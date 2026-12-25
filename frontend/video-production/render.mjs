import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ffmpegPath from "ffmpeg-static";
import puppeteer from "puppeteer-core";
import { generateSoundtrack } from "./audio.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const EDGE_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const FPS = 30;
const IS_TEST = process.argv.includes("--test");
const START_FRAME = IS_TEST ? 180 : 0; // Test clip: t = 6.0s..10.0s (Pain -> Solution swoop + giant globs)
const FRAME_COUNT = IS_TEST ? 120 : 900; // 4s test or full 30s (900 frames)
const OUTPUT_DIR = path.join(__dirname, "dist");
const AUDIO_WAV = path.join(OUTPUT_DIR, "soundtrack.wav");
const OUTPUT_MP4 = path.join(OUTPUT_DIR, IS_TEST ? "ascendary-test-clip.mp4" : "ascendary-intro.mp4");
const OUTPUT_POSTER = path.join(OUTPUT_DIR, "ascendary-intro-poster.webp");

function buildEmbeddedFontCss() {
  const specs = [
    { family: "Manrope", weight: 500, file: "manrope-500.woff2" },
    { family: "Manrope", weight: 600, file: "manrope-600.woff2" },
    { family: "Manrope", weight: 700, file: "manrope-700.woff2" },
    { family: "Manrope", weight: 800, file: "manrope-800.woff2" },
    { family: "DM Sans", weight: 400, file: "dm-sans-400.woff2" },
    { family: "DM Sans", weight: 500, file: "dm-sans-500.woff2" },
    { family: "DM Sans", weight: 700, file: "dm-sans-700.woff2" },
    { family: "DM Mono", weight: 400, file: "dm-mono-400.woff2" },
    { family: "DM Mono", weight: 500, file: "dm-mono-500.woff2" },
  ];
  return specs
    .map((s) => {
      const b64 = fs.readFileSync(path.join(__dirname, "fonts", s.file)).toString("base64");
      return `@font-face { font-family: '${s.family}'; font-style: normal; font-weight: ${s.weight}; font-display: swap; src: url(data:font/woff2;base64,${b64}) format('woff2'); }`;
    })
    .join("\n");
}

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  console.log("1. Synthesizing 30s instrumental soundtrack...");
  generateSoundtrack(AUDIO_WAV, 30);

  console.log("2. Loading scene.html with embedded WOFF2 fonts & approved ASCENDARY logo...");
  const logoPath = path.resolve(__dirname, "../public/assets/brand/ascendary-logo-reference.jpg");
  const logoB64 = fs.readFileSync(logoPath).toString("base64");
  const fontCss = buildEmbeddedFontCss();

  const html = fs
    .readFileSync(path.join(__dirname, "scene.html"), "utf8")
    .replace("/* FONT_FACE_INJECT */", fontCss)
    .replace("__LOGO_SRC__", `data:image/jpeg;base64,${logoB64}`);

  console.log("3. Spawning ffmpeg encoder...");
  const ffmpegArgs = [
    "-y",
    "-f", "image2pipe",
    "-vcodec", "mjpeg",
    "-r", String(FPS),
    "-i", "pipe:0",
  ];
  if (!IS_TEST) {
    ffmpegArgs.push("-i", AUDIO_WAV, "-c:a", "aac", "-b:a", "192k", "-shortest");
  } else {
    ffmpegArgs.push("-ss", String(START_FRAME / FPS), "-t", String(FRAME_COUNT / FPS), "-i", AUDIO_WAV, "-c:a", "aac", "-b:a", "192k", "-shortest");
  }
  ffmpegArgs.push(
    "-c:v", "libx264",
    "-pix_fmt", "yuv420p",
    "-preset", "medium",
    "-crf", "17",
    "-movflags", "+faststart",
    OUTPUT_MP4
  );

  const ffmpeg = spawn(ffmpegPath, ffmpegArgs);
  let ffmpegErr = "";
  ffmpeg.stderr.on("data", (chunk) => {
    ffmpegErr += chunk.toString();
  });

  const ffmpegDone = new Promise((resolve, reject) => {
    ffmpeg.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg exited with ${code}:\n${ffmpegErr}`));
    });
  });

  async function launchFreshPage() {
    const browser = await puppeteer.launch({
      executablePath: EDGE_PATH,
      headless: true,
      args: [
        "--no-sandbox",
        "--disable-gpu",
        "--enable-unsafe-swiftshader",
        "--disable-dev-shm-usage",
        "--window-size=1920,1080",
      ],
    });
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
    await page.setContent(html, { waitUntil: "domcontentloaded" });
    const readiness = await page.evaluate(async () => {
      await window.__logoReady;
      await document.fonts.ready;
      return {
        manropeLoaded: document.fonts.check("800 64px Manrope"),
        dmSansLoaded: document.fonts.check("400 32px 'DM Sans'"),
        dmMonoLoaded: document.fonts.check("500 20px 'DM Mono'"),
      };
    });
    if (!readiness.manropeLoaded || !readiness.dmSansLoaded || !readiness.dmMonoLoaded) {
      throw new Error("Required brand fonts failed to load: " + JSON.stringify(readiness));
    }
    return { browser, page, readiness };
  }

  // Recycle Edge every 150 frames (~28s) to avoid Chromium renderer limits on long runs
  const CHUNK_SIZE = 150;
  const tStart = Date.now();
  let verifiedLogged = false;

  for (let chunkStart = 0; chunkStart < FRAME_COUNT; chunkStart += CHUNK_SIZE) {
    const chunkEnd = Math.min(FRAME_COUNT, chunkStart + CHUNK_SIZE);
    const { browser, page, readiness } = await launchFreshPage();
    if (!verifiedLogged) {
      console.log("   Font verification:", readiness);
      verifiedLogged = true;
    }

    for (let i = chunkStart; i < chunkEnd; i++) {
      const frame = START_FRAME + i;
      await page.evaluate((idx) => window.renderFrame(idx), frame);
      const jpgBuf = await page.screenshot({ type: "jpeg", quality: 94 });
      if (!ffmpeg.stdin.write(jpgBuf)) {
        await new Promise((r) => ffmpeg.stdin.once("drain", r));
      }
      if (!IS_TEST && frame === 885) {
        const pngBuf = await page.screenshot({ type: "png" });
        fs.writeFileSync(path.join(OUTPUT_DIR, "poster-frame.png"), pngBuf);
      }
      if (i % 75 === 0) {
        const elapsed = ((Date.now() - tStart) / 1000).toFixed(1);
        console.log(`   Rendered ${i}/${FRAME_COUNT} (frame ${frame}) in ${elapsed}s`);
      }
    }
    await browser.close();
  }
  ffmpeg.stdin.end();
  await ffmpegDone;

  if (!IS_TEST) {
    console.log("4. Encoding ascendary-intro-poster.webp...");
    await new Promise((resolve, reject) => {
      const p = spawn(ffmpegPath, [
        "-y",
        "-i", path.join(OUTPUT_DIR, "poster-frame.png"),
        "-c:v", "libwebp",
        "-quality", "90",
        OUTPUT_POSTER,
      ]);
      p.on("close", (c) => (c === 0 ? resolve() : reject(new Error(`webp exit ${c}`))));
    });
  }

  console.log("Done:", OUTPUT_MP4);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
