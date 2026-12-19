import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent, PointerEvent } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { createMiniPCRenderer, initialAngle, viewHeight, viewWidth } from "./drawMiniPC";
import "./MiniPC.css";

const dragThreshold = 7;
const keyboardStep = 15;

interface Gesture {
  id: number;
  startX: number;
  startY: number;
  startAngle: number;
  intent: "pending" | "rotate" | "scroll";
}

export default function MiniPC() {
  const { language } = useLanguage();
  const spanish = language === "es";
  const descriptionId = useId();
  const control = useRef<HTMLButtonElement>(null);
  const body = useRef<HTMLCanvasElement>(null);
  const light = useRef<HTMLCanvasElement>(null);
  const view = useRef({ angle: initialAngle, lit: true });
  const requestDraw = useRef<(() => void) | null>(null);
  const gesture = useRef<Gesture | null>(null);
  const suppressClick = useRef(false);
  const [lit, setLit] = useState(true);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const element = control.current;
    if (!element || !body.current || !light.current) return;
    const render = createMiniPCRenderer(body.current, light.current);
    if (!render) return;

    let frame: number | null = null;
    const draw = () => {
      frame = null;
      render(view.current.angle, view.current.lit, element.clientWidth, element.clientHeight);
    };
    const schedule = () => {
      if (frame === null) frame = requestAnimationFrame(draw);
    };
    requestDraw.current = schedule;
    const observer = new ResizeObserver(schedule);
    observer.observe(element);
    window.addEventListener("resize", schedule);
    draw();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", schedule);
      if (frame !== null) cancelAnimationFrame(frame);
      requestDraw.current = null;
    };
  }, []);

  function rotate(angle: number) {
    view.current.angle = angle % 360;
    requestDraw.current?.();
  }

  function beginGesture(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0 || gesture.current) return;
    suppressClick.current = false;
    gesture.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startAngle: view.current.angle,
      intent: "pending",
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveGesture(event: PointerEvent<HTMLButtonElement>) {
    const active = gesture.current;
    if (!active || active.id !== event.pointerId || active.intent === "scroll") return;
    const dx = event.clientX - active.startX;
    const dy = event.clientY - active.startY;
    if (active.intent === "pending") {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < dragThreshold) return;
      suppressClick.current = true;
      if (event.pointerType === "touch" && Math.abs(dy) > Math.abs(dx)) {
        active.intent = "scroll";
        return;
      }
      if (Math.abs(dx) < dragThreshold) return;
      active.intent = "rotate";
      setDragging(true);
    }

    const degreesPerPixel = 360 / Math.max(260, event.currentTarget.clientWidth);
    rotate(active.startAngle - dx * degreesPerPixel);
  }

  function endGesture(event: PointerEvent<HTMLButtonElement>) {
    const active = gesture.current;
    if (!active || active.id !== event.pointerId) return;
    if (
      event.type !== "pointerup" ||
      Math.max(Math.abs(event.clientX - active.startX), Math.abs(event.clientY - active.startY)) >= dragThreshold
    ) {
      suppressClick.current = true;
    }
    gesture.current = null;
    setDragging(false);
  }

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (event.detail > 0 && suppressClick.current) return;
    view.current.lit = !view.current.lit;
    setLit(view.current.lit);
    requestDraw.current?.();
  }

  function handleKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    switch (event.key) {
      case "ArrowLeft":
      case "ArrowUp":
        rotate(view.current.angle + keyboardStep);
        break;
      case "ArrowRight":
      case "ArrowDown":
        rotate(view.current.angle - keyboardStep);
        break;
      case "Home":
        rotate(initialAngle);
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  return (
    <>
      <button
        ref={control}
        type="button"
        className="mini-pc"
        data-dragging={dragging || undefined}
        aria-label={spanish ? "Iluminación de la tapa del Mini PC" : "Mini PC lid lighting"}
        aria-pressed={lit}
        aria-describedby={descriptionId}
        aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Home"
        onPointerDown={beginGesture}
        onPointerMove={moveGesture}
        onPointerUp={endGesture}
        onPointerCancel={endGesture}
        onLostPointerCapture={endGesture}
        onKeyDown={handleKey}
        onClick={handleClick}
      >
        <canvas ref={body} className="mini-pc__canvas" width={viewWidth} height={viewHeight} aria-hidden="true" />
        <canvas ref={light} className="mini-pc__canvas mini-pc__canvas--light" width={viewWidth} height={viewHeight} aria-hidden="true" />
      </button>
      <span id={descriptionId} hidden>
        {spanish
          ? "Arrastra en horizontal o usa las flechas para girar el Mini PC. Inicio vuelve a la vista inicial. Toca, haz clic o pulsa Intro o Espacio para encender o apagar la luz."
          : "Drag horizontally or use the arrow keys to rotate the Mini PC. Home restores the starting view. Tap, click, or press Enter or Space to toggle the light."}
      </span>
    </>
  );
}
