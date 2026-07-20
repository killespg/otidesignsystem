"use client";

import * as React from "react";

class FlowParticle {
  x = 0;
  y = 0;
  vx = 0;
  vy = 0;
  age = 0;
  life = 0;

  constructor(private width: number, private height: number) {
    this.reset();
  }

  reset() {
    this.x = Math.random() * this.width;
    this.y = Math.random() * this.height;
    this.vx = 0;
    this.vy = 0;
    this.age = 0;
    this.life = Math.random() * 200 + 100;
  }

  update(mouse: { x: number; y: number }) {
    const angle = (Math.cos(this.x * 0.005) + Math.sin(this.y * 0.005)) * Math.PI;
    this.vx += Math.cos(angle) * 0.2;
    this.vy += Math.sin(angle) * 0.2;

    const dx = mouse.x - this.x;
    const dy = mouse.y - this.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 150) {
      const f = (150 - dist) / 150;
      this.vx -= dx * f * 0.05;
      this.vy -= dy * f * 0.05;
    }

    this.x += this.vx;
    this.y += this.vy;
    this.vx *= 0.95;
    this.vy *= 0.95;
    this.age++;
    if (this.age > this.life) this.reset();
    if (this.x < 0) this.x = this.width;
    if (this.x > this.width) this.x = 0;
    if (this.y < 0) this.y = this.height;
    if (this.y > this.height) this.y = 0;
  }

  draw(ctx: CanvasRenderingContext2D, color: string) {
    ctx.fillStyle = color;
    ctx.globalAlpha = 1 - Math.abs(this.age / this.life - 0.5) * 2;
    ctx.fillRect(this.x, this.y, 1.5, 1.5);
  }
}

/**
 * Canvas flow-field particle background, accent-colored, reacting to the
 * mouse with a repulsion force. Self-contained: sizes to its parent and
 * tears its animation loop / listeners down on unmount.
 */
export function ParticleBackground({
  className,
  color = "#a78bfa",
}: {
  className?: string;
  color?: string;
}) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles: FlowParticle[] = [];
    let raf = 0;
    const mouse = { x: -1000, y: -1000 };

    const init = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      particles = Array.from({ length: 250 }, () => new FlowParticle(width, height));
    };
    init();

    const animate = () => {
      ctx.fillStyle = "rgba(15,13,17,0.15)";
      ctx.fillRect(0, 0, width, height);
      particles.forEach((p) => {
        p.update(mouse);
        p.draw(ctx, color);
      });
      raf = requestAnimationFrame(animate);
    };
    animate();

    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };
    const onResize = () => init();

    container.addEventListener("mousemove", onMove);
    container.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      container.removeEventListener("mousemove", onMove);
      container.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [color]);

  return <canvas ref={canvasRef} className={className} style={{ display: "block", width: "100%", height: "100%" }} />;
}
