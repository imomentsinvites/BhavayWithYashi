import React from "react";
import { HeartIcon } from "./common/Icons";
import { WEDDING_DATA } from "../constants/weddingData";

export function BlessingsSection() {
  return (
    <section className="family-section py-16 md:py-24 px-6 relative overflow-hidden text-center">
      <div className="max-w-md mx-auto relative z-10">
        <HeartIcon className="w-7 h-7 mx-auto text-primary mb-3" />
        <p className="event-eyebrow">With the blessings of our elders</p>
        <h2 className="font-calligraphy text-4xl md:text-5xl text-primary mb-2">The Arora Family</h2>
        <p className="welcome-closing">We look forward to celebrating with you</p>
        <p className="rsvp-number">{WEDDING_DATA.hashtag}</p>
      </div>
    </section>
  );
}
