"use client";

import { useEffect, useRef } from "react";

const noticeKey = "vaw-direct-appointments-v1";

export default function AppointmentNotice() {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || typeof dialog.showModal !== "function") return;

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
      className="w-[calc(100%-2rem)] max-w-md rounded-xl border border-color1 bg-white p-6 text-center shadow-xl backdrop:bg-black/40"
    >
      <h2 id="appointment-notice-title" className="font2 text-2xl text-color1">
        To schedule an appointment
      </h2>
      <p id="appointment-notice-description" className="mt-3">
        Appointments are available Thursdays and Fridays. Please call or text
        {" (209) 751-8676"} to schedule directly.
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <a href="tel:+12097518676" className="rounded-lg border border-color1 px-4 py-2 text-color1 underline">
          Call
        </a>
        <a href="sms:+12097518676" className="rounded-lg border border-color1 px-4 py-2 text-color1 underline">
          Text
        </a>
        <form method="dialog">
          <button autoFocus className="rounded-lg bg-color1 px-4 py-2 text-white">
            Close
          </button>
        </form>
      </div>
    </dialog>
  );
}
