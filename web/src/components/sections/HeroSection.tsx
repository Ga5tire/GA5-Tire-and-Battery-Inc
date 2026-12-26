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
        <div className={s.battery}><Image src="/images/ga5-battery.webp" alt="" fill sizes="(max-width:760px) 27vw, 15vw" />
          <svg className={s.spark} viewBox="0 0 160 44" aria-hidden="true">
            <path d="M24 35L44 19 51 24 76 6 70 21 88 17 99 26 116 15 135 35 M88 17L103 5 110 9"/>
          </svg>
        </div>
        <button type="button" className={s.pause} onClick={() => setPaused(!paused)}>
          {paused ? "Play motion" : "Pause motion"}
        </button>
      </div>
      <div className={s.copy}>
        <h1>Skip the shop.<br /><em>Order online.</em></h1>
        <p>Compare tires from home. Get free nationwide shipping on eligible tires or request local battery installation.</p>
        <div className={s.actions}>
          <Link href="/shop/tires">
            <Image src="/images/ga5-wheel.webp" width={96} height={96} alt="" />
            <span>Shop Tires</span>
          </Link>
          <Link href="/shop/batteries">
            <Image src="/images/ga5-battery.webp" width={132} height={88} alt="" />
            <span>Shop Batteries</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
