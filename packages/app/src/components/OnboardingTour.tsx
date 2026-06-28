"use client";

import { useState, useEffect, useCallback } from "react";
import { X, ChevronRight, ChevronLeft, Search, Bookmark, Wallet, Star, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

const TOUR_KEY = "bc_tour_done";

interface Step {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const STEPS: Step[] = [
  {
    icon: <Search size={28} style={{ color: "#f59e0b" }} />,
    title: "Find skilled workers",
    description:
      "Use the search bar to find tradespeople by name, skill, or location. Filter by category to narrow results.",
  },
  {
    icon: <Bookmark size={28} style={{ color: "#f59e0b" }} />,
    title: "Save your favourites",
    description:
      "Tap the bookmark icon on any worker card to save them. Access all your saved workers from the Bookmarks page.",
  },
  {
    icon: <Wallet size={28} style={{ color: "#f59e0b" }} />,
    title: "Pay with Stellar",
    description:
      "Connect your Freighter wallet to send instant, low-fee payments directly to workers on the Stellar network.",
  },
  {
    icon: <Star size={28} style={{ color: "#f59e0b" }} />,
    title: "Leave a review",
    description:
      "After hiring a worker, leave a rating and comment to help others in the community make informed decisions.",
  },
];

interface Props {
  forceShow?: boolean;
  onClose?: () => void;
}

export default function OnboardingTour({ forceShow, onClose }: Props) {
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (process.env.NODE_ENV === "development") return;
    if (forceShow) {
      setVisible(true);
      setStep(0);
      return;
    }
    const done = localStorage.getItem(TOUR_KEY);
    if (!done) setVisible(true);
  }, [forceShow]);

  const close = useCallback(() => {
    localStorage.setItem(TOUR_KEY, "1");
    setVisible(false);
    onClose?.();
  }, [onClose]);

  const next = () => {
    if (step < STEPS.length - 1) setStep((s) => s + 1);
    else close();
  };

  const prev = () => setStep((s) => Math.max(0, s - 1));

  if (!visible) return null;

  const current = STEPS[step];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label="Onboarding tour"
    >
      <div
        className="relative w-full max-w-sm rounded-2xl p-8 shadow-2xl"
        style={{ background: "#0c1220", border: "1px solid #1e2a42" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          type="button"
          onClick={close}
          aria-label="Skip tour"
          className="absolute right-4 top-4 rounded-full p-1 transition-colors"
          style={{ color: "#5a6e8a" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#eef2ff")}
          onMouseLeave={e => (e.currentTarget.style.color = "#5a6e8a")}
        >
          <X size={16} />
        </button>

        {/* Step icon */}
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl"
          style={{ background: "rgba(245,158,11,0.12)" }}>
          {current.icon}
        </div>

        {/* Content */}
        <h2 className="mb-2 text-lg font-bold text-white">{current.title}</h2>
        <p className="text-sm leading-relaxed" style={{ color: "#a0b0cc" }}>
          {current.description}
        </p>

        {/* Dots */}
        <div className="mt-6 flex items-center justify-center gap-1.5">
          {STEPS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setStep(i)}
              aria-label={`Go to step ${i + 1}`}
              className="rounded-full transition-all"
              style={{
                height: "8px",
                width: i === step ? "20px" : "8px",
                background: i === step ? "#f59e0b" : "#1e2a42",
              }}
            />
          ))}
        </div>

        {/* Navigation */}
        <div className="mt-5 flex items-center justify-between">
          <button
            type="button"
            onClick={prev}
            disabled={step === 0}
            className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm transition-colors disabled:opacity-0"
            style={{ color: "#a0b0cc" }}
          >
            <ChevronLeft size={15} /> Back
          </button>

          <button
            type="button"
            onClick={next}
            className="flex items-center gap-1 rounded-lg px-5 py-2 text-sm font-semibold text-[#05080f] transition-all hover:brightness-110"
            style={{ background: "linear-gradient(135deg, #fbbf24, #f59e0b)" }}
          >
            {step < STEPS.length - 1 ? (
              <>Next <ChevronRight size={15} /></>
            ) : (
              "Get started"
            )}
          </button>
        </div>

        {/* Skip link */}
        {step < STEPS.length - 1 && (
          <p className="mt-3 text-center text-xs">
            <button
              type="button"
              onClick={close}
              className="transition-colors hover:underline"
              style={{ color: "#f59e0b" }}
            >
              Skip tour
            </button>
          </p>
        )}
      </div>
    </div>
  );
}

export function RestartTourButton({ className }: { className?: string }) {
  const [show, setShow] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setShow(true)}
        className={cn(
          "flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs transition-colors",
          className
        )}
        style={{ color: "#a0b0cc", borderColor: "#1e2a42" }}
      >
        <RotateCcw size={12} /> Restart tour
      </button>
      {show && <OnboardingTour forceShow onClose={() => setShow(false)} />}
    </>
  );
}
