import React, { useEffect, useRef, useState } from "react";
import { HeartIcon } from "./common/Icons";
import { WEDDING_DATA } from "../constants/weddingData";

export function WelcomeSection() {
  const frameRef = useRef(null);
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const element = frameRef.current;
    if (!element || !("IntersectionObserver" in window)) {
      setEntered(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setEntered(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <section className="welcome-luxe-section relative px-6 py-20 md:py-24 overflow-hidden text-center">
      <div className="welcome-glow welcome-glow-one" aria-hidden="true" />
      <div className="welcome-glow welcome-glow-two" aria-hidden="true" />
      <div ref={frameRef} className={`welcome-frame max-w-2xl mx-auto relative z-10 ${entered ? "welcome-entered" : ""}`}>
        <div className="welcome-topline">A joyful union · 18 January 2027</div>
        <div className="luxe-ornament"><span /> <HeartIcon size={17} /> <span /></div>
        <p className="welcome-blessing">With the blessings of</p>
        <h2 className="welcome-elder">Mrs. Laxmi Arora</h2>
        <p className="welcome-relation">W/o Late Mr. Mahesh Arora</p>
        <p className="welcome-invite">cordially invite you to celebrate the</p>
        <p className="welcome-celebration">Wedding Ceremony</p>
        <p className="welcome-granddaughter">of their beloved grandson</p>
        <h3 className="welcome-couple">Bhavay</h3>
        <p className="welcome-parent-line">S/o Mrs. Sonia Arora &amp; Mr. Yogesh Arora</p>
        <div className="welcome-with"><span /> with <span /></div>
        <h3 className="welcome-couple">Yashi</h3>
        <p className="welcome-parent-line">D/o Mrs. Lata Saini &amp; Mr. Jai Bhagwan Saini</p>
        <div className="luxe-ornament welcome-bottom-ornament"><span /> <HeartIcon size={14} /> <span /></div>
        <p className="welcome-closing">Your presence will make our special day even more memorable</p>
      </div>
    </section>
  );
}
