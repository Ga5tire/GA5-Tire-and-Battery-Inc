import Image from "next/image";
import Link from "next/link";
import { TireSearchWidget } from "@/components/sections/shop/TireSearchWidget";
import s from "./Drive.module.css";

export function HomeTireSearch() {
  return (
    <section className={s.finder}>
      <div className={s.guide}>
        <Image src="/images/ga5-wheel.webp" width={300} height={300} alt="" />
        <h2>Which tires fit?</h2>
        <p><strong>By vehicle</strong><br />Choose your year, make, model and trim. Check the size against the sticker inside the driver’s door.</p>
        <p><strong>By size</strong><br />Look for a code like <b>225/65R17</b> on your tire. Enter the width, aspect ratio and rim diameter in that order.</p>
        <Link href="#brands">Browse tire brands →</Link>
      </div>
      <div className={s.widget}><TireSearchWidget /></div>
      <div className={s.deals}>
        <Image className={s.offerPhoto} src="/images/financing-online.webp" alt="" width={480} height={240} />
        <div><h2>Rebates &amp; special offers</h2><p>Check eligible tires, purchase dates and claim deadlines before ordering.</p></div>
        <Link href="/deals">View offers →</Link>
      </div>
    </section>
  );
}
