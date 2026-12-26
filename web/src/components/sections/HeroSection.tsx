"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import s from "./Drive.module.css";

export function HeroSection() {
  const [paused, setPaused] = useState(false);
  const scene = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = scene.current;
    if (!el || paused) return;
    let frame = 0;
    function draw() {
      frame = 0;
      if (!el) return;
      const { top, height } = el.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -top / height));
      el.style.setProperty("--turn", progress * 210 + "deg");
      el.style.setProperty("--lift", progress * 32 + "px");
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    draw();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, [paused]);

  return (
    <section ref={scene} className={s.hero} data-paused={paused}>
      <div className={s.scene}>
        <Image src="/images/ga5-road.webp" alt="" fill priority sizes="100vw" className={s.road} />
        <div className={s.car}><Image src="/images/ga5-car.webp" alt="" fill sizes="18vw" /></div>
        <div className={s.wheel}><Image src="/images/ga5-wheel.webp" alt="" fill priority sizes="(max-width: 760px) 43vw, 24vw" /></div>
        <div className={s.battery}><Image src="/images/ga5-battery.webp" alt="" fill sizes="(max-width:760px) 27vw, 15vw" /></div>
        <button type="button" className={s.pause} onClick={() => setPaused(!paused)}>
          {paused ? "Play motion" : "Pause motion"}
        </button>
      </div>
      <div className={s.copy}>
        <h1>Skip the shop.<br /><em>Order online.</em></h1>
        <p>Compare tires from home and get free nationwide shipping on eligible tire orders. Need a battery? Check your fit and local installation options.</p>
        <div className={s.actions}>
          <Link href="/shop/tires">Shop Tires</Link>
          <Link href="/shop/batteries">Shop Batteries</Link>
        </div>
      </div>
    </section>
  );
}
