import { useEffect, useRef, useState } from "react";
import "./Loader.css";
import * as Anime from "animejs";

const { createTimeline, cubicBezier, animate } = Anime;
const spring = Anime.spring ?? Anime.createSpring;

export default function Loader({
  color = "#477dff",
  fontFamily = "system-ui",
  fontSize = 64,
  fontWeight = 400,
  fontColor = "#ffffff",
  easing = "bezier",
  bezier = [0.83, 0, 0.17, 1],
  springBounce = 0.25,
  duration = 2400,
  startDelay = 200,
  holdDelay = 1200,
  exitDuration = 1000,
  preview = false,
}) {
  const textRef = useRef(null);
  const sliderRef = useRef(null);
  const containerRef = useRef(null);
  const [visible, setVisible] = useState(true);

  const [x1, y1, x2, y2] = bezier;

  useEffect(() => {
    if (!containerRef.current) return;

    const counter = { value: 0 };
    const milestones = [37, 82, 100];
    const stepDuration = duration / milestones.length;

    let timeout;
    let exitAnimation;

    const getEase = (time) =>
      easing === "spring"
        ? spring({ bounce: springBounce, duration: time })
        : cubicBezier(x1, y1, x2, y2);

    const render = () => {
      const value = Math.max(0, Math.min(100, counter.value));

      if (textRef.current) {
        textRef.current.textContent = `${Math.round(value)}%`;
      }

      if (sliderRef.current) {
        sliderRef.current.style.width = `${value}%`;
      }
    };

    const timeline = createTimeline({
      delay: startDelay,
      onComplete: () => {
        timeout = setTimeout(() => {
          exitAnimation = animate(containerRef.current, {
            translateX: "100%",
            duration: exitDuration,
            ease: getEase(exitDuration),
            onComplete: () => setVisible(false),
          });
        }, holdDelay);
      },
    });

    milestones.forEach((value) => {
      timeline.add(counter, {
        value,
        duration: stepDuration,
        ease: getEase(stepDuration),
        onUpdate: render,
      });
    });

    return () => {
      clearTimeout(timeout);
      timeline.revert();
      exitAnimation?.revert();
    };
  }, [
    duration,
    startDelay,
    holdDelay,
    exitDuration,
    easing,
    springBounce,
    x1,
    y1,
    x2,
    y2,
  ]);

  if (!visible) return null;

  return (
    <div
      className="sprites-loader"
      style={{
        position: preview ? "absolute" : "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden",
        zIndex: preview ? 1 : 9999,
      }}
    >
      <div
        ref={containerRef}
        className="sprites-loader-panel"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <div
          ref={sliderRef}
          className="sprites-loader-slider"
          style={{ backgroundColor: color }}
        />

        <section className="sprites-loader-center">
          <span
            ref={textRef}
            style={{
              fontFamily,
              fontSize,
              fontWeight,
              color: fontColor,
            }}
          >
            0%
          </span>
        </section>
      </div>
    </div>
  );
}