"use client";

import { useEffect, useRef, type HTMLAttributes, type ReactNode } from "react";

type Props = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  padding?: number;
  magnetStrength?: number;
  maxOffset?: number;
  axis?: "both" | "x" | "y";
  disabled?: boolean;
};

export default function Magnet({
  children,
  padding = 80,
  magnetStrength = 5,
  maxOffset = 14,
  axis = "both",
  disabled = false,
  className = "",
  ...props
}: Props) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef({ padding, magnetStrength, maxOffset, axis, disabled });

  useEffect(() => {
    settingsRef.current = { padding, magnetStrength, maxOffset, axis, disabled };
  }, [padding, magnetStrength, maxOffset, axis, disabled]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    if (!wrapper || !inner) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0, active: false };
    const current = { x: 0, y: 0 };
    const velocity = { x: 0, y: 0 };
    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      frame = 0;
      const dt = Math.min((now - (last || now)) / 1000, 1 / 30);
      last = now;
      const rect = wrapper.getBoundingClientRect();
      const s = settingsRef.current;
      const dx = pointer.x - (rect.left + rect.width / 2);
      const dy = pointer.y - (rect.top + rect.height / 2);
      const outside = Math.hypot(Math.max(0, Math.abs(dx) - rect.width / 2), Math.max(0, Math.abs(dy) - rect.height / 2));
      const pull = !reduce && !s.disabled && pointer.active && outside <= s.padding ? 1 - outside / Math.max(s.padding, 1) : 0;
      let tx = s.axis === "y" ? 0 : dx / s.magnetStrength * pull;
      let ty = s.axis === "x" ? 0 : dy / s.magnetStrength * pull;
      const length = Math.hypot(tx, ty);
      if (length > s.maxOffset) { tx *= s.maxOffset / length; ty *= s.maxOffset / length; }
      const stiffness = 190;
      const damping = 24;
      velocity.x += (stiffness * (tx - current.x) - damping * velocity.x) * dt;
      velocity.y += (stiffness * (ty - current.y) - damping * velocity.y) * dt;
      current.x += velocity.x * dt;
      current.y += velocity.y * dt;
      inner.style.transform = `translate3d(${current.x.toFixed(2)}px,${current.y.toFixed(2)}px,0)`;
      const moving = Math.abs(tx - current.x) > .08 || Math.abs(ty - current.y) > .08 || Math.abs(velocity.x) + Math.abs(velocity.y) > .1;
      if (moving) frame = requestAnimationFrame(tick);
      else { current.x = tx; current.y = ty; velocity.x = 0; velocity.y = 0; last = 0; }
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };
    const onMove = (event: PointerEvent) => { if (event.pointerType === "touch") return; pointer.x = event.clientX; pointer.y = event.clientY; pointer.active = true; wake(); };
    const onLeave = () => { pointer.active = false; wake(); };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("blur", onLeave);
    document.addEventListener("pointerout", (event) => { if (!event.relatedTarget) onLeave(); });
    wake();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return (
    <div ref={wrapperRef} className={className} {...props}>
      <div ref={innerRef} className="will-change-transform">{children}</div>
    </div>
  );
}
