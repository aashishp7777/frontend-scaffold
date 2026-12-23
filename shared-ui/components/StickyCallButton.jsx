import React from "react";

export default function StickyCallButton({ phone, label = "Call Us" }) {
  const classes = `
    fixed bottom-6 right-6 z-40
    flex items-center gap-2
    bg-green-600 text-white
    px-5 py-3 rounded-full
    shadow-lg hover:bg-green-700
    transition duration-200
  `;

  if (!phone) {
    return (
      <button
        disabled
        className={`${classes} opacity-60 cursor-not-allowed`}
        title="Contact number not configured"
      >
        ☎ {label}
      </button>
    );
  }

  return (
    <a href={`tel:${phone}`} aria-label={`Call ${phone}`} className={classes}>
      <span aria-hidden="true">☎</span>
      <span>{label}</span>
    </a>
  );
}
