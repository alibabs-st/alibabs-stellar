"use client";

import { useState } from "react";
import { ChevronRight, CheckCircle, User, Wallet, Users } from "lucide-react";

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

export default function OnboardingModal({
  isOpen,
  onClose,
  onComplete,
}: OnboardingModalProps) {
  const [step, setStep] = useState(1);

  const steps = [
    {
      number: 1,
      title: "Complete Your Profile",
      description: "Add a profile picture and bio to help workers know who you are.",
      icon: <User size={32} style={{ color: "#f59e0b" }} />,
      action: "Go to Profile",
    },
    {
      number: 2,
      title: "Connect Your Wallet",
      description: "Link your Stellar wallet to send tips and payments securely.",
      icon: <Wallet size={32} style={{ color: "#f59e0b" }} />,
      action: "Connect Wallet",
    },
    {
      number: 3,
      title: "Explore Workers",
      description: "Browse skilled workers in your area and find the perfect match.",
      icon: <Users size={32} style={{ color: "#f59e0b" }} />,
      action: "Browse Workers",
    },
  ];

  const currentStep = steps[step - 1];
  const progress = (step / steps.length) * 100;

  const handleNext = () => {
    if (step < steps.length) {
      setStep(step + 1);
    } else {
      onComplete();
      onClose();
    }
  };

  const handleSkip = () => {
    onComplete();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        {/* Progress bar */}
        <div className="h-1 bg-[#1e2a42]">
          <div
            className="h-full transition-all duration-300"
            style={{ width: `${progress}%`, background: "linear-gradient(90deg,#fbbf24,#f59e0b)" }}
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Content */}
        <div className="p-8 text-center">
          <div className="mb-6 flex justify-center">{currentStep.icon}</div>

          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {currentStep.title}
          </h2>

          <p className="text-gray-600 mb-8">{currentStep.description}</p>

          {/* Step indicator */}
          <div className="flex justify-center gap-2 mb-8">
            {steps.map((s) => (
              <div
                key={s.number}
                className={`h-2 w-2 rounded-full transition-colors ${
                  s.number <= step ? "bg-[#f59e0b]" : "bg-[#1e2a42]"
                }`}
              />
            ))}
          </div>

          {/* Buttons */}
          <div className="space-y-3">
            <button
              onClick={handleNext}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-md font-medium transition-colors text-[#05080f]"
              style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}
            >
              {currentStep.action}
              <ChevronRight size={18} />
            </button>

            <button
              onClick={handleSkip}
              className="w-full text-gray-600 py-2.5 rounded-md font-medium hover:bg-gray-100 transition-colors"
            >
              Skip for now
            </button>
          </div>

          {/* Step counter */}
          <p className="text-xs text-gray-500 mt-4">
            Step {step} of {steps.length}
          </p>
        </div>
      </div>
    </div>
  );
}
