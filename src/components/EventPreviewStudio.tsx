"use client";

import { useState } from "react";
import { Calendar, Check, MapPin, Users } from "lucide-react";

type PreviewTheme = "ivory" | "charcoal";
type PreviewTab = "invitation" | "itinerary" | "rsvp";

export function EventPreviewStudio() {
  const [theme, setTheme] = useState<PreviewTheme>("ivory");
  const [tab, setTab] = useState<PreviewTab>("invitation");
  const [guestName, setGuestName] = useState("");
  const [attendance, setAttendance] = useState<"attending" | "unable">(
    "attending"
  );
  const [rsvpSent, setRsvpSent] = useState(false);

  const isDark = theme === "charcoal";

  return (
    <div className="rounded-3xl border border-warm-grey bg-soft-white p-4 sm:p-6">
      {/* Studio Controls Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-warm-grey pb-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-burnt-orange">
            Live Demo Preview
          </span>
          <p className="text-xs text-muted">
            Interactive sample invitation — switch theme or test guest flows
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTheme("ivory")}
            aria-pressed={theme === "ivory"}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              theme === "ivory"
                ? "bg-charcoal text-soft-white"
                : "border border-warm-grey bg-warm-ivory text-charcoal"
            }`}
          >
            Warm Ivory
          </button>
          <button
            type="button"
            onClick={() => setTheme("charcoal")}
            aria-pressed={theme === "charcoal"}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              theme === "charcoal"
                ? "bg-charcoal text-soft-white"
                : "border border-warm-grey bg-warm-ivory text-charcoal"
            }`}
          >
            Evening Charcoal
          </button>
        </div>
      </div>

      {/* Simulated Event Website Viewport */}
      <div
        className={`mt-5 rounded-2xl border p-4 transition-colors duration-300 sm:p-8 ${
          isDark
            ? "border-white/10 bg-charcoal text-warm-ivory"
            : "border-warm-grey bg-warm-ivory/65 text-charcoal"
        }`}
      >
        {/* Simulated Event Nav */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 border-b pb-4 ${
            isDark ? "border-white/10" : "border-charcoal/10"
          }`}
        >
          <span className="max-w-full truncate font-mono text-[10px] uppercase tracking-[0.2em] text-burnt-orange">
            celebrate.invytra.in/aarav-and-diya
          </span>
          <div className="flex gap-1">
            {(
              [
                { id: "invitation", label: "Invitation" },
                { id: "itinerary", label: "Itinerary" },
                { id: "rsvp", label: "Live RSVP" },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  tab === item.id
                    ? "bg-burnt-orange text-soft-white"
                    : isDark
                    ? "text-warm-ivory/70 hover:text-warm-ivory"
                    : "text-muted hover:text-charcoal"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Simulated Content */}
        {tab === "invitation" && (
          <div className="py-8 text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-burnt-orange">
              Live Demo Invitation Specimen
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Aarav &amp; Diya
            </h2>
            <p
              className={`mx-auto mt-3 max-w-md text-sm leading-relaxed ${
                isDark ? "text-warm-ivory/75" : "text-muted"
              }`}
            >
              A bespoke celebration hub crafted for effortless sharing across
              WhatsApp and mobile browsers—replacing static PDFs.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 ${
                  isDark
                    ? "border-white/15 bg-white/5"
                    : "border-charcoal/15 bg-soft-white"
                }`}
              >
                <Calendar className="h-3.5 w-3.5 text-burnt-orange" aria-hidden="true" />
                <span>December 19, 2026 &middot; 6:00 PM</span>
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 ${
                  isDark
                    ? "border-white/15 bg-white/5"
                    : "border-charcoal/15 bg-soft-white"
                }`}
              >
                <MapPin className="h-3.5 w-3.5 text-burnt-orange" aria-hidden="true" />
                <span>Taj Malabar Courtyard, Kochi</span>
              </span>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => setTab("rsvp")}
                className="inline-flex h-10 items-center rounded-full bg-burnt-orange px-6 text-xs font-medium text-soft-white transition-colors hover:bg-burnt-orange-hover"
              >
                Preview Guest RSVP Flow
              </button>
            </div>
          </div>
        )}

        {tab === "itinerary" && (
          <div className="py-5 space-y-3">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-burnt-orange">
              Multi-Session Sample Schedule
            </h2>
            {[
              {
                time: "Day 01 // Evening",
                title: "Welcome Dinner & Sangeet",
                place: "Waterfront Pavilion • Festive Attire",
              },
              {
                time: "Day 02 // Morning",
                title: "Wedding Ceremony & Muhurtham",
                place: "Heritage Courtyard • Map Pin Included",
              },
              {
                time: "Day 02 // Afternoon",
                title: "Reception Banquet & Portraits",
                place: "Palm Lawn Pavilion • 1:00 PM",
              },
            ].map((slot) => (
              <div
                key={slot.time}
                className={`flex flex-col justify-between gap-1 rounded-xl border p-4 sm:flex-row sm:items-center ${
                  isDark
                    ? "border-white/10 bg-white/[0.04]"
                    : "border-charcoal/10 bg-soft-white"
                }`}
              >
                <div>
                  <span className="font-mono text-[10px] text-burnt-orange">
                    {slot.time}
                  </span>
                  <p className="mt-0.5 text-sm font-semibold">{slot.title}</p>
                </div>
                <span
                  className={`text-xs ${
                    isDark ? "text-warm-ivory/65" : "text-muted"
                  }`}
                >
                  {slot.place}
                </span>
              </div>
            ))}
          </div>
        )}

        {tab === "rsvp" && (
          <div className="py-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-burnt-orange">
                Interactive Guest RSVP Demo
              </h2>
              <span
                className={`inline-flex items-center gap-1 text-xs ${
                  isDark ? "text-warm-ivory/70" : "text-muted"
                }`}
              >
                <Users className="h-3.5 w-3.5 text-burnt-orange" aria-hidden="true" />
                Live host tracking
              </span>
            </div>

            {rsvpSent ? (
              <div
                className={`mt-4 rounded-xl border p-5 text-center ${
                  isDark
                    ? "border-burnt-orange/40 bg-white/5"
                    : "border-burnt-orange/30 bg-soft-white"
                }`}
              >
                <div className="mx-auto inline-flex h-9 w-9 items-center justify-center rounded-full bg-burnt-orange text-soft-white">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </div>
                <p className="mt-3 text-sm font-semibold">
                  Sample RSVP recorded for {guestName || "Guest"} (
                  {attendance === "attending" ? "Attending" : "Unable to attend"}).
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setRsvpSent(false);
                    setGuestName("");
                  }}
                  className="mt-3 text-xs underline underline-offset-4 opacity-80 hover:opacity-100"
                >
                  Reset demo
                </button>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Type a guest name to test..."
                  aria-label="Sample guest name"
                  className={`h-10 w-full rounded-xl border px-3.5 text-xs focus:outline-none ${
                    isDark
                      ? "border-white/15 bg-black/30 text-warm-ivory placeholder:text-warm-ivory/40"
                      : "border-charcoal/15 bg-soft-white text-charcoal placeholder:text-muted/60"
                  }`}
                />
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setAttendance("attending")}
                    className={`min-h-[40px] rounded-xl border px-2 text-[11px] font-medium transition-colors sm:h-9 sm:text-xs ${
                      attendance === "attending"
                        ? "border-burnt-orange bg-burnt-orange/15 text-burnt-orange"
                        : isDark
                        ? "border-white/15 text-warm-ivory/70"
                        : "border-charcoal/15 text-muted"
                    }`}
                  >
                    Joyfully Attending
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttendance("unable")}
                    className={`min-h-[40px] rounded-xl border px-2 text-[11px] font-medium transition-colors sm:h-9 sm:text-xs ${
                      attendance === "unable"
                        ? "border-burnt-orange bg-burnt-orange/15 text-burnt-orange"
                        : isDark
                        ? "border-white/15 text-warm-ivory/70"
                        : "border-charcoal/15 text-muted"
                    }`}
                  >
                    Sending Wishes
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setRsvpSent(true)}
                  className="h-10 w-full rounded-full bg-burnt-orange text-xs font-medium text-soft-white transition-colors hover:bg-burnt-orange-hover"
                >
                  Confirm Sample RSVP
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
