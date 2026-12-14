"use client";
import { useState } from "react";
const steps = [
  [
    "Route",
    "The assistant recognizes a rescheduling request and hands it to the scheduling agent. No booking changes yet.",
  ],
  [
    "Look up",
    "After verifying the patient’s identity, the scheduling service checks the existing booking and available Friday slots. The model cannot invent a time.",
  ],
  [
    "Confirm",
    "The assistant offers an available slot and asks the patient to confirm. The original appointment stays in place until the patient agrees.",
  ],
  [
    "Update",
    "Once the patient agrees, the service submits the change. The assistant waits for a successful response before reporting the new time.",
  ],
];
export default function Demo() {
  const [step, setStep] = useState(0);
  return (
    <details className="demo">
      <summary>
        Follow a sample request<span className="plus"></span>
      </summary>
      <small>Illustrative workflow · No patient data</small>
      <blockquote>“Can I move my appointment to Friday morning?”</blockquote>
      <div id="steps" role="group" aria-label="Explore the request">
        {steps.map(([label], i) => (
          <button
            key={label}
            aria-pressed={i === step}
            onClick={() => setStep(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div id="result" aria-live="polite">
        {steps[step][1]}
      </div>
    </details>
  );
}
