import React from "react";
import { HeartIcon, WhatsAppIcon } from "./common/Icons";
import { WEDDING_DATA } from "../constants/weddingData";

function PhoneIcon({ className = "w-5 h-5" }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.35 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z"/></svg>;
}

export function RSVPSection() {
  return (
    <section className="family-section py-16 md:py-20 px-6 relative overflow-hidden text-center">
      <div className="max-w-xl mx-auto relative z-10">
        <p className="event-eyebrow">YOUR PRESENCE IS OUR PRESENT</p>
        <h2 className="font-calligraphy text-5xl md:text-7xl text-primary mb-2">RSVP</h2>
        <p className="rsvp-intro">For timings, travel, or anything at all.</p>
        <div className="rsvp-contact-list">
          {WEDDING_DATA.contacts.map((contact) => (
            <article className="rsvp-contact-row" key={contact.phone}>
              <div className="rsvp-contact-details">
                <h3>{contact.name}</h3>
                <p>{contact.role}</p>
                <a className="rsvp-contact-number" href={`tel:+91${contact.phone}`}>{contact.phone}</a>
              </div>
              <div className="rsvp-contact-actions">
                <a className="rsvp-call-action" href={`tel:+91${contact.phone}`} aria-label={`Call ${contact.name}`}><PhoneIcon /></a>
                <a className="rsvp-whatsapp-action" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${contact.name}`}><WhatsAppIcon /></a>
              </div>
            </article>
          ))}
        </div>
        <p className="rsvp-contact-closing"><HeartIcon className="w-4 h-4" /> We can't wait to celebrate with you</p>
      </div>
    </section>
  );
}
