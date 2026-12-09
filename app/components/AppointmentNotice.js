"use client";

import { useEffect, useRef } from "react";

const noticeKey = "vaw-direct-appointments-v2";

export default function AppointmentNotice() {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open || typeof dialog.showModal !== "function") return;

    try {
      if (sessionStorage.getItem(noticeKey)) return;
    } catch {
      // Direct booking instructions are still shown below without storage.
    }

    dialog.showModal();
    try {
      sessionStorage.setItem(noticeKey, "shown");
    } catch {
      // The notice still works if storage is disabled.
    }
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="appointment-notice-title"
      aria-describedby="appointment-notice-description"
      className="max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl border border-color1/15 border-t-4 border-t-color1 bg-white px-6 py-7 text-center shadow-2xl backdrop:bg-slate-950/50 sm:px-9 sm:py-8"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-color1">
        Valley Allergy + Wellness
      </p>
      <h2 id="appointment-notice-title" className="font2 mt-3 text-2xl text-color1 sm:text-3xl">
        Appointment Scheduling
      </h2>
      <p id="appointment-notice-description" className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
        Due to limited availability, appointments are now scheduled directly by phone or text.
        Appointments are available Thursdays and Fridays.
      </p>
      <p className="mt-4 text-lg font-semibold tabular-nums text-color1">
        (209) 751-8676
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <a
          href="tel:+12097518676"
          className="rounded-lg bg-color1 px-4 py-3 text-sm font-semibold text-white hover:bg-color1/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-color1"
        >
          Call
        </a>
        <a
          href="sms:+12097518676"
          className="rounded-lg border border-color1 px-4 py-3 text-sm font-semibold text-color1 hover:bg-color1/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-color1"
        >
          Text
        </a>
      </div>
      <form method="dialog" className="mt-4">
        <button
          type="submit"
          autoFocus
          className="rounded-md px-4 py-3 text-sm font-medium text-slate-700 underline underline-offset-4 hover:text-color1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-color1"
        >
          Close
        </button>
      </form>
    </dialog>
  );
}
