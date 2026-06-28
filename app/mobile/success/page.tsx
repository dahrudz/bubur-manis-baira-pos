"use client";

import { Suspense, useEffect, useRef } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { MaterialIcon } from "@/components/material-icon";
import { formatRupiah } from "@/lib/format";

class Particle {
  x: number;
  y: number;
  size: number;
  speed: number;
  angle: number;
  spin: number;
  color: string;
  canvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height - canvas.height;
    this.size = Math.random() * 8 + 4;
    this.speed = Math.random() * 3 + 2;
    this.angle = Math.random() * 360;
    this.spin = Math.random() * 0.2 - 0.1;
    this.color = ["#006e2f", "#4ae176", "#22c55e", "#d5e0f8"][
      Math.floor(Math.random() * 4)
    ];
  }

  update() {
    this.y += this.speed;
    this.angle += this.spin;
    if (this.y > this.canvas.height) {
      this.y = -20;
      this.x = Math.random() * this.canvas.width;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.fillStyle = this.color;
    ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
    ctx.restore();
  }
}

function MobileSuccessContent() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // The change amount shown here must always come from the transaction
  // that was just completed (passed via the URL from the checkout page),
  // never from a hardcoded value or a previous transaction.
  const searchParams = useSearchParams();
  const change = Number(searchParams.get("change") ?? 0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 40 }, () => new Particle(canvas));
    let rafId: number;

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw(ctx);
      });
      rafId = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="bg-background text-on-background font-body-main min-h-screen flex flex-col items-center justify-center overflow-hidden relative">
      <div className="fixed inset-0 z-0 flex flex-col blur-md scale-105 pointer-events-none opacity-40">
        <header className="flex justify-between items-center h-20 px-container-padding w-full bg-surface border-b border-outline-variant">
          <h1 className="font-store-name text-store-name text-primary">
            Brew &amp; Sip POS
          </h1>
        </header>
        <main className="flex-1 p-container-padding grid grid-cols-2 gap-product-card-gap">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="bg-surface-container-low rounded-xl h-32 border border-outline-variant"
            />
          ))}
        </main>
      </div>

      <div className="fixed inset-0 bg-on-background/40 backdrop-blur-sm z-40" />

      <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
        <div className="bg-surface-container-lowest w-full max-w-sm rounded-[32px] overflow-hidden shadow-2xl animate-pop-in border border-outline-variant flex flex-col items-center text-center p-8 relative">
          <div className="relative w-48 h-48 mb-6">
            <Image
              alt="Transaction Successful"
              fill
              className="object-contain relative z-20"
              src="https://lh3.googleusercontent.com/aida/AP1WRLu0QzePYz1EZ5Q38_ZCsYuntLqBoCbxpoiDKaevMe8S2o0HmmCxewYzcTx9AHpTUFSHVLEv_AmRI8AMU0AyDYG5ASuMrgNYSowQMX9Iha9db16XZLRTFCHzfUBlfF368gTIRueoIxR6OGhZLmdp3F6vua-M6g9ymPpaL0WJO3qmINZLH8MxUYOnIrfln4ktI70FIBNKeY78j6ac4bra8RIuvYGafgFQqEn-pyespqan3kB1A-2yLs7yfcUY"
            />
            <div className="absolute inset-0 bg-primary/5 rounded-full scale-125 blur-2xl z-10" />
          </div>

          <div className="space-y-2 mb-8">
            <h2 className="font-section-title text-section-title text-on-surface">
              Payment Successful
            </h2>
            <p className="font-body-main text-body-main text-on-surface-variant">
              Transaction ID: #BSP-98234
            </p>
          </div>

          <div className="w-full bg-secondary-container/50 rounded-2xl p-6 mb-8 border border-outline-variant/30">
            <p className="font-caption text-caption text-on-secondary-container mb-1 uppercase tracking-wider">
              Change Due
            </p>
            <p className="font-store-name text-[36px] text-primary">
              {formatRupiah(change)}
            </p>
          </div>

          <div className="w-full space-y-3">
            <button className="w-full h-[56px] bg-primary text-on-primary rounded-xl font-section-title text-section-title flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-md">
              <MaterialIcon name="print" />
              Print Receipt
            </button>
            <a
              href="/mobile"
              className="w-full h-[56px] bg-surface-container-high text-on-surface rounded-xl font-section-title text-section-title flex items-center justify-center gap-2 active:scale-95 transition-transform border border-outline-variant"
            >
              <MaterialIcon name="add" />
              New Transaction
            </a>
          </div>

          <div className="absolute -top-12 -left-12 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-secondary/10 rounded-full blur-2xl" />
        </div>
      </div>

      <canvas ref={canvasRef} className="confetti-canvas" />
    </div>
  );
}

export default function MobileSuccessPage() {
  return (
    <Suspense fallback={null}>
      <MobileSuccessContent />
    </Suspense>
  );
}
