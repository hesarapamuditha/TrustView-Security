"use client";

import { useActionState, useEffect, useRef } from "react";
import { createInquiry } from "@/actions/inquiry";
import { Loader2, CheckCircle, AlertTriangle } from "lucide-react";

const services = [
  "CCTV Installation",
  "CCTV Camera Sales",
  "DVR / NVR Setup",
  "Smart Home Security",
  "Office Security Solutions",
  "CCTV Maintenance",
  "General Inquiry",
];

const initialState = {
  success: false,
  message: "",
  errors: {},
};

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(createInquiry, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  // Clear form on success
  useEffect(() => {
    if (state.success && formRef.current) {
      formRef.current.reset();
    }
  }, [state.success]);

  return (
    <div className="bg-card border border-border/80 rounded-3xl p-6 sm:p-10 shadow-xl glow-card relative">
      <h2 className="text-xl sm:text-2xl font-black text-white tracking-wide mb-6">
        Send Us an Inquiry
      </h2>

      <form ref={formRef} action={formAction} className="flex flex-col gap-5">
        {/* State Banner */}
        {state.message && (
          <div
            className={`p-4 rounded-xl flex items-start gap-3 text-xs sm:text-sm font-medium ${
              state.success
                ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                : "bg-amber-500/10 border border-amber-500/20 text-amber-400"
            }`}
          >
            {state.success ? (
              <CheckCircle className="w-5 h-5 shrink-0" />
            ) : (
              <AlertTriangle className="w-5 h-5 shrink-0" />
            )}
            <span>{state.message}</span>
          </div>
        )}

        {/* Name input */}
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-muted">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            placeholder="John Doe"
            disabled={isPending}
            className="w-full px-4 py-3 bg-secondary border border-border rounded-xl text-white placeholder-muted focus:outline-none focus:border-primary/50 text-sm transition-colors duration-300 disabled:opacity-50"
          />
          {state.errors?.name && (
            <p className="text-xs text-red-400 font-semibold mt-0.5">{state.errors.name[0]}</p>
          )}
        </div>

        {/* Phone input */}
        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-muted">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            placeholder="e.g. 0712088090"
            disabled={isPending}
            className="w-full px-4 py-3 bg-secondary border border-border rounded-xl text-white placeholder-muted focus:outline-none focus:border-primary/50 text-sm transition-colors duration-300 disabled:opacity-50"
          />
          {state.errors?.phone && (
            <p className="text-xs text-red-400 font-semibold mt-0.5">{state.errors.phone[0]}</p>
          )}
        </div>

        {/* Service selection dropdown */}
        <div className="flex flex-col gap-2">
          <label htmlFor="serviceNeeded" className="text-xs font-bold uppercase tracking-wider text-muted">
            Service Needed
          </label>
          <select
            id="serviceNeeded"
            name="serviceNeeded"
            disabled={isPending}
            className="w-full px-4 py-3 bg-secondary border border-border rounded-xl text-white focus:outline-none focus:border-primary/50 text-sm transition-colors duration-300 disabled:opacity-50 appearance-none cursor-pointer"
          >
            {services.map((service) => (
              <option key={service} value={service} className="bg-secondary text-white">
                {service}
              </option>
            ))}
          </select>
          {state.errors?.serviceNeeded && (
            <p className="text-xs text-red-400 font-semibold mt-0.5">{state.errors.serviceNeeded[0]}</p>
          )}
        </div>

        {/* Message input */}
        <div className="flex flex-col gap-2">
          <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-muted">
            Your Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            placeholder="Please write details about your premises or product requirements..."
            disabled={isPending}
            className="w-full px-4 py-3 bg-secondary border border-border rounded-xl text-white placeholder-muted focus:outline-none focus:border-primary/50 text-sm transition-colors duration-300 resize-none disabled:opacity-50"
          />
          {state.errors?.message && (
            <p className="text-xs text-red-400 font-semibold mt-0.5">{state.errors.message[0]}</p>
          )}
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={isPending}
          className="w-full py-3.5 rounded-xl bg-primary hover:bg-primary-hover text-black font-extrabold text-xs uppercase tracking-wider transition-colors shadow-lg shadow-primary/15 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          {isPending ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <span>Send Inquiry</span>
          )}
        </button>
      </form>
    </div>
  );
}
