import { useEffect, useRef, useState } from "react";
import "./cinematic-intro.css";

const FILM_DURATION_SEC = 30;
const OPENING_POSTER_SRC = "/assets/video/ascendary-intro-opening.webp";
const FALLBACK_POSTER_SRC = "/assets/video/ascendary-intro-poster.webp";
const DESKTOP_VIDEO_SRC = "/assets/video/ascendary-intro-desktop.mp4";
const MOBILE_VIDEO_SRC = "/assets/video/ascendary-intro-mobile.mp4";

const STORY_CHAPTERS = [
  {
    title: "Discover",
    detail: "Understand your strengths and identify meaningful gaps.",
  },
  {
    title: "Develop",
    detail: "Build real skills across Python, DSA, DBMS, and SQL.",
  },
  {
    title: "Demonstrate",
    detail: "Show what you can do through objective verification.",
  },
  {
    title: "Rise",
    detail: "Turn verified progress into clear direction.",
  },
] as const;

function clamp(value: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Locally controlled sticky cinematic stage.
 * - Strict activation boundary: video stays at 0.00s while user scrolls through the Hero.
 * - Activates only when #story reaches top: 0 of the viewport and stays pinned until final frame completes.
 * - Holds the final ASCENDARY logo cleanly before releasing into ChallengeSection.
 * - Zero progress bar or chrome overlays.
 */
export function CinematicIntroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function"
      ? window.matchMedia("(max-width: 768px)").matches
      : false
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const mobileQuery = window.matchMedia("(max-width: 768px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onMobileChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    const onMotionChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);

    mobileQuery.addEventListener("change", onMobileChange);
    motionQuery.addEventListener("change", onMotionChange);
    return () => {
      mobileQuery.removeEventListener("change", onMobileChange);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  // Preload video shortly before user reaches the #story activation boundary
  useEffect(() => {
    if (prefersReducedMotion || shouldLoadVideo) return;
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") {
      setShouldLoadVideo(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px 0px" }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [prefersReducedMotion, shouldLoadVideo]);

  // Strict sticky-bounded scroll controller with damped playhead interpolation
  useEffect(() => {
    if (prefersReducedMotion || hasError) return;
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    let rafId = 0;
    let targetTime = 0;
    let displayedTime = 0;
    let pendingTargetTime: number | null = null;

    const getDuration = () =>
      Number.isFinite(video.duration) && video.duration > 0
        ? video.duration
        : FILM_DURATION_SEC;

    const computeScrollTarget = () => {
      const rect = section.getBoundingClientRect();
      const maxScroll = Math.max(1, section.offsetHeight - window.innerHeight);
      const duration = getDuration();

      // STRICT boundary: hold at exactly 0s while Hero is still transitioning out
      if (rect.top > 0) {
        return { progress: 0, time: 0, forceSnap: true };
      }

      // Past final frame: lock cleanly on final frame while sticky releases
      if (-rect.top >= maxScroll) {
        return { progress: 1, time: Math.max(0, duration - 0.04), forceSnap: true };
      }

      // Reach final logo reveal by 94% of sticky runway so the ending holds cleanly before release
      const rawProgress = clamp(-rect.top / maxScroll, 0, 1);
      const filmProgress = clamp(rawProgress / 0.94, 0, 1);
      return {
        progress: filmProgress,
        time: Math.max(0, Math.min(duration - 0.04, filmProgress * duration)),
        forceSnap: false,
      };
    };

    const seekVideo = (timeSec: number) => {
      if (video.readyState < 1 || video.seeking) {
        pendingTargetTime = timeSec;
        return;
      }
      if (Math.abs(video.currentTime - timeSec) > 0.025) {
        video.currentTime = timeSec;
      }
    };

    const tick = () => {
      rafId = 0;
      const diff = targetTime - displayedTime;

      if (Math.abs(diff) <= 0.025 || Math.abs(diff) > 10) {
        displayedTime = targetTime;
      } else {
        const maxStep = 0.4;
        const step = Math.max(-maxStep, Math.min(maxStep, diff * 0.2));
        displayedTime += step;
      }

      seekVideo(displayedTime);

      if (Math.abs(targetTime - displayedTime) > 0.025) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleSync = () => {
      const { time, forceSnap } = computeScrollTarget();
      targetTime = time;
      if (forceSnap) {
        displayedTime = time;
        seekVideo(time);
        return;
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onLoadedMetadata = () => {
      video.pause();
      setIsVideoReady(true);
      const { time } = computeScrollTarget();
      targetTime = time;
      displayedTime = time;
      if (pendingTargetTime !== null) {
        const next = pendingTargetTime;
        pendingTargetTime = null;
        seekVideo(next);
      } else {
        seekVideo(time);
      }
    };

    const onSeeked = () => {
      if (pendingTargetTime !== null) {
        const next = pendingTargetTime;
        pendingTargetTime = null;
        seekVideo(next);
      }
    };

    const onCanPlay = () => {
      video.pause();
      setIsVideoReady(true);
    };

    const onError = () => {
      setHasError(true);
    };

    video.pause();
    video.addEventListener("loadedmetadata", onLoadedMetadata);
    video.addEventListener("seeked", onSeeked);
    video.addEventListener("canplay", onCanPlay);
    video.addEventListener("error", onError);

    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => scheduleSync())
        : null;
    resizeObserver?.observe(section);

    scheduleSync();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      video.removeEventListener("seeked", onSeeked);
      video.removeEventListener("canplay", onCanPlay);
      video.removeEventListener("error", onError);
    };
  }, [prefersReducedMotion, hasError, shouldLoadVideo, isMobile]);

  const videoSrc = isMobile ? MOBILE_VIDEO_SRC : DESKTOP_VIDEO_SRC;

  if (prefersReducedMotion || hasError) {
    return (
      <section
        ref={sectionRef}
        className="sb-cinematic sb-cinematic--static"
        id="story"
        aria-label="ASCENDARY interactive story"
      >
        <div className="sb-cinematic__fallback">
          <div className="sb-cinematic__fallback-media">
            <img
              src={FALLBACK_POSTER_SRC}
              alt="ASCENDARY — Discover, Develop, Demonstrate, Rise"
            />
          </div>
          <div className="sb-cinematic__fallback-chapters">
            {STORY_CHAPTERS.map((chapter) => (
              <div className="sb-cinematic__chapter" key={chapter.title}>
                <strong>{chapter.title}</strong>
                <span>{chapter.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="sb-cinematic"
      id="story"
      aria-label="ASCENDARY scroll-driven brand film"
    >
      <p className="sb-sr-only">
        ASCENDARY brand film: Moving from unfocused practice to clarity across
        Discover, Develop (Python, DSA, DBMS, SQL), Demonstrate, and Rise.
      </p>

      <div className="sb-cinematic__sticky">
        <div className="sb-cinematic__frame">
          <video
            ref={videoRef}
            className="sb-cinematic__video"
            src={shouldLoadVideo ? videoSrc : undefined}
            poster={OPENING_POSTER_SRC}
            muted
            playsInline
            preload={shouldLoadVideo ? "auto" : "metadata"}
            controls={false}
            disablePictureInPicture
            aria-hidden="true"
          />
          <img
            src={OPENING_POSTER_SRC}
            alt=""
            aria-hidden="true"
            className={`sb-cinematic__poster ${
              isVideoReady ? "sb-cinematic__poster--hidden" : ""
            }`}
          />
          <div className="sb-cinematic__edge sb-cinematic__edge--top" aria-hidden="true" />
          <div className="sb-cinematic__edge sb-cinematic__edge--bottom" aria-hidden="true" />
          <div className="sb-cinematic__edge sb-cinematic__edge--sides" aria-hidden="true" />
          {shouldLoadVideo && !isVideoReady && (
            <div className="sb-cinematic__status" aria-live="polite">
              Loading visual story…
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
