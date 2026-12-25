import type { KeyboardEvent, PointerEvent } from "react";
import { useCallback, useRef, useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import "./learning-comparison.css";

const WITHOUT_ITEMS = [
  {
    title: "Learning from scattered resources",
    detail: "Jumping between tutorials, playlists, and sheets without continuity.",
  },
  {
    title: "Unclear skill gaps",
    detail: "Unsure which concepts are actually solid and which ones slow you down.",
  },
  {
    title: "Difficulty understanding progress",
    detail: "Counting hours studied without objective proof of practical ability.",
  },
  {
    title: "No structured learning direction",
    detail: "Guessing what topic to revise or practise next.",
  },
] as const;

const WITH_ITEMS = [
  {
    title: "Discover strengths and skill gaps",
    detail: "Start with a structured baseline across Python, DSA, DBMS, and SQL.",
  },
  {
    title: "Develop relevant skills",
    detail: "Turn identified gaps into focused learning and deliberate practice.",
  },
  {
    title: "Demonstrate practical capability",
    detail: "Verify understanding through objective code and query evaluation.",
  },
  {
    title: "Understand learning progress and direction",
    detail: "Use evidence from each cycle to choose your next step with clarity.",
  },
] as const;

function clampPct(value: number): number {
  return Math.max(0, Math.min(100, value));
}

/**
 * Interactive horizontal diff comparison between learning without and with ASCENDARY.
 * Initial state shows 100% WITHOUT ASCENDARY (split = 0%).
 * Dragging left -> right reveals WITH ASCENDARY; supports mouse, touch, and keyboard.
 */
export function LearningComparisonSection() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const [splitPct, setSplitPct] = useState(0);

  const updateFromClientX = useCallback((clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0) return;
    setSplitPct(clampPct(((clientX - rect.left) / rect.width) * 100));
  }, []);

  const onStagePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onStagePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    } catch {
      // Ignore if pointer capture was already released
    }
  };

  const onHandleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const step = e.shiftKey ? 10 : 5;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setSplitPct((prev) => clampPct(prev + step));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSplitPct((prev) => clampPct(prev - step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setSplitPct(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setSplitPct(100);
    }
  };

  // Clamp visual handle center slightly inside the outer edges so it is never clipped
  const handleLeftCss = `clamp(22px, ${splitPct.toFixed(2)}%, calc(100% - 22px))`;

  return (
    <section
      className="sb-compare sb-section"
      id="compare"
      aria-labelledby="compare-heading"
    >
      <div className="sb-compare__header">
        <h2 id="compare-heading">
          See the shift in
          <br />
          <span className="sb-accent-line">how you prepare</span>
        </h2>
        <p>
          Compare fragmented preparation against a structured loop grounded in
          diagnosis, deliberate practice, and verification.
        </p>
      </div>

      <div className="sb-compare__meta">
        <span className="sb-compare__hint">
          Drag right to compare →
        </span>
        <span aria-live="polite">
          {splitPct < 10
            ? "Showing: Without ASCENDARY"
            : splitPct > 90
              ? "Showing: With ASCENDARY"
              : `${Math.round(splitPct)}% revealed`}
        </span>
      </div>

      <div
        ref={stageRef}
        className="sb-compare__stage"
        onPointerDown={onStagePointerDown}
        onPointerMove={onStagePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {/* Base layer: Without ASCENDARY */}
        <div
          className="sb-compare__layer sb-compare__layer--without"
          data-testid="compare-without"
        >
          <span className="sb-compare__eyebrow">Without ASCENDARY</span>
          <h3 className="sb-compare__heading">Effort without a reliable signal</h3>
          <ul className="sb-compare__list">
            {WITHOUT_ITEMS.map((item) => (
              <li className="sb-compare__item" key={item.title}>
                <span className="sb-compare__marker" aria-hidden="true" />
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Revealed overlay layer: With ASCENDARY */}
        <div
          className="sb-compare__layer sb-compare__layer--with"
          data-testid="compare-with"
          style={{
            clipPath: `inset(0 ${(100 - splitPct).toFixed(2)}% 0 0)`,
          }}
          aria-hidden={splitPct === 0}
        >
          <span className="sb-compare__eyebrow">With ASCENDARY</span>
          <h3 className="sb-compare__heading">Direction backed by evidence</h3>
          <ul className="sb-compare__list">
            {WITH_ITEMS.map((item) => (
              <li className="sb-compare__item" key={item.title}>
                <span className="sb-compare__marker" aria-hidden="true" />
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Divider line & keyboard/touch drag handle */}
        <div
          className="sb-compare__divider"
          style={{ left: handleLeftCss }}
        >
          <button
            type="button"
            role="slider"
            className="sb-compare__handle"
            aria-label="Compare learning without ASCENDARY and with ASCENDARY"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(splitPct)}
            onKeyDown={onHandleKeyDown}
            onPointerDown={(e) => {
              e.stopPropagation();
              draggingRef.current = true;
              stageRef.current?.setPointerCapture?.(e.pointerId);
            }}
          >
            <ArrowLeftRight size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
