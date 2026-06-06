"use client";
import React from "react";

const SSALogo = () => (
  <img
    src="/footer_logo.png"
    alt="Signature Slam Academy"
    className="w-36 h-auto object-contain"
  />
);

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const XIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.213 5.567 5.95-5.567Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const YoutubeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29.1 29.1 0 0 0 1 12a29.1 29.1 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20.06 12 20.06 12 20.06s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29.1 29.1 0 0 0 23 12a29.1 29.1 0 0 0-.46-5.58z" />
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.38 2 2 0 0 1 3.62 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6 6l.96-1.87a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 15z" />
  </svg>
);

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const ArrowRight = () => (
  <svg width="32" height="12" viewBox="0 0 40 12" fill="none">
    <line x1="0" y1="6" x2="34" y2="6" stroke="white" strokeWidth="1.5" />
    <path d="M28 1L34 6L28 11" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const row1 = ["About Us", "Coaches", "News", "Matches", "Events", "FAQs"];
const row2 = ["Programs", "Amenities", "Blogs"];

export default function FooterSection() {
  return (
    <div className="w-full font-sans bg-white overflow-x-hidden">

      {/* Hero Cards Row — stack on mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2" style={{ minHeight: "280px" }}>
        {/* Our Coaches */}
        <div
          className="relative flex flex-col justify-end overflow-hidden"
          style={{
            padding: "2rem",
            minHeight: "200px",
            background: "linear-gradient(to right, rgba(0,0,0,0.65) 50%, rgba(0,0,0,0.3) 100%), url('coaches.png') center/cover no-repeat",
          }}
        >
          <span className="absolute top-6 right-8 w-2.5 h-2.5 rounded-full bg-white opacity-80" />
          <h2 className="text-white font-bold tracking-tight" style={{ fontSize: "1.4rem", marginBottom: "0.5rem" }}>Our Coaches</h2>
          <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.75)", marginBottom: "1rem", maxWidth: "22rem" }}>
            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
          </p>
          <button className="flex items-center gap-3 text-white text-sm font-medium">
            Read More <ArrowRight />
          </button>
        </div>

        {/* Events */}
        <div
          className="relative flex flex-col justify-end overflow-hidden"
          style={{
            padding: "2rem",
            minHeight: "200px",
            background: "linear-gradient(to right, rgba(120,160,0,0.85) 40%, rgba(140,180,0,0.7) 100%), center/cover no-repeat",
          }}
        >
           <span className="absolute top-6 right-8 w-2.5 h-2.5 rounded-full bg-white opacity-80" />
          {/* Events logo */}
          <img
            src="/events.png"
            alt="Events logo"
            style={{ position: "absolute", top: "50%", right: "2rem", transform: "translateY(-50%)", height: "60%", maxHeight: "120px", width: "auto", objectFit: "contain", mixBlendMode: "multiply" }}
          />
          <h2 className="text-white font-bold tracking-tight" style={{ fontSize: "1.4rem", marginBottom: "0.5rem" }}>Events</h2>
          <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.85)", marginBottom: "1rem", maxWidth: "22rem" }}>
            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
          </p>
          <button className="flex items-center gap-3 text-white text-sm font-medium">
            Read More <ArrowRight />
          </button>
        </div>
      </div>

      {/* Footer — stacks vertically on mobile, side-by-side on desktop */}
      <div className="flex flex-col md:flex-row md:items-center" style={{ padding: "2.5rem 1.5rem", gap: "2rem" }}>

        {/* Logo — centered on mobile */}
        <div className="flex justify-center md:justify-start md:flex-shrink-0" style={{ minWidth: "9rem" }}>
          <SSALogo />
        </div>

        {/* RIGHT: Nav links + contact info */}
        <div className="flex flex-col w-full" style={{ gap: "1.5rem", minWidth: 0 }}>

          {/* Nav Links — 3 cols on mobile, 6 on desktop */}
          <div
            className="grid grid-cols-3 md:grid-cols-6"
            style={{ rowGap: "0.75rem" }}
          >
            {row1.map((link) => (
              <a key={link} href="#" className="text-gray-700 text-sm hover:text-black transition-colors">
                {link}
              </a>
            ))}
            {row2.map((link) => (
              <a key={link} href="#" className="text-gray-700 text-sm hover:text-black transition-colors">
                {link}
              </a>
            ))}
          </div>

          <hr style={{ borderColor: "#bbb", borderTopWidth: "2px" }} />

          {/* Contact + Social — stack on mobile, row on desktop */}
          <div className="flex flex-col sm:flex-row sm:items-start" style={{ gap: "2rem" }}>
            {/* Address & Contact */}
            <div style={{ flex: 1 }}>
              <h3 className="font-semibold text-base" style={{ color: "#7ab800", marginBottom: "0.75rem" }}>
                Signature Slam Academy
              </h3>
              <p className="text-gray-600 text-sm" style={{ marginBottom: "0.75rem" }}>
                30 Wills Hill Road, Lovedale, NSW
              </p>
              <div className="flex items-center gap-2 text-gray-600 text-sm" style={{ marginBottom: "0.5rem" }}>
                <span style={{ color: "#7ab800" }}><PhoneIcon /></span>
                + 91 5642589752
              </div>
              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <span style={{ color: "#7ab800" }}><MailIcon /></span>
                info@ssagroup.com
              </div>
            </div>

            {/* Social */}
            <div style={{ flexShrink: 0 }}>
              <h3 className="font-semibold text-base" style={{ color: "#7ab800", marginBottom: "0.75rem" }}>
                Connect with us
              </h3>
              <div className="flex items-center" style={{ gap: "1rem" }}>
                <a href="#" style={{ color: "#555" }} onMouseEnter={e => (e.currentTarget.style.color = "#7ab800")} onMouseLeave={e => (e.currentTarget.style.color = "#555")}><FacebookIcon /></a>
                <a href="#" style={{ color: "#555" }} onMouseEnter={e => (e.currentTarget.style.color = "#7ab800")} onMouseLeave={e => (e.currentTarget.style.color = "#555")}><XIcon /></a>
                <a href="#" style={{ color: "#555" }} onMouseEnter={e => (e.currentTarget.style.color = "#7ab800")} onMouseLeave={e => (e.currentTarget.style.color = "#555")}><InstagramIcon /></a>
                <a href="#" style={{ color: "#555" }} onMouseEnter={e => (e.currentTarget.style.color = "#7ab800")} onMouseLeave={e => (e.currentTarget.style.color = "#555")}><YoutubeIcon /></a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar — wraps on mobile */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 text-xs"
        style={{
          padding: "1rem 1.5rem",
          background: "linear-gradient(to right, #1a3a5c, #7ab800)",
          color: "rgba(255,255,255,0.9)",
        }}
      >
        <span>Terms And Condition</span>
        <span>© 2023 All Rights Reserved www.signatureslamacademy.com</span>
        <span>Privacy Policy</span>
      </div>

    </div>
  );
}