"use client";

import { useState } from "react";
import { FormSuccess, FormError } from "@/components/FormStatus";

export default function PrayerPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    request: "",
    anonymous: false,
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/prayer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
      setForm({ name: "", email: "", request: "", anonymous: false });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Please try again.");
    }
  }

  return (
    <>
      <section className="bg-oak text-limestone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
            Prayer Requests in Alice, Texas
          </h1>
          <p className="mt-4 text-limestone-200 font-body text-lg max-w-2xl leading-relaxed">
            Share what is on your heart. Every request is held in confidence.
          </p>
        </div>
      </section>

      <section className="section-padding bg-limestone-50">
        <div className="container-narrow">
          {status === "success" ? (
            <FormSuccess message="Your prayer request has been received. Thank you for sharing." />
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {status === "error" && <FormError message={errorMsg} />}

              <div className="flex items-start gap-3">
                <input
                  id="anonymous"
                  type="checkbox"
                  checked={form.anonymous}
                  onChange={(e) => setForm({ ...form, anonymous: e.target.checked })}
                  className="mt-1 h-4 w-4 rounded border-limestone-300 text-gold focus:ring-gold-200"
                />
                <label htmlFor="anonymous" className="text-sm font-body text-oak-500">
                  Submit anonymously
                </label>
              </div>

              {!form.anonymous && (
                <>
                  <div>
                    <label htmlFor="prayer-name" className="block text-sm font-body font-medium text-oak mb-2">
                      Name
                    </label>
                    <input
                      id="prayer-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border-2 border-limestone-200 font-body text-oak focus:border-gold focus:ring-2 focus:ring-gold-200 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="prayer-email" className="block text-sm font-body font-medium text-oak mb-2">
                      Email (optional)
                    </label>
                    <input
                      id="prayer-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border-2 border-limestone-200 font-body text-oak focus:border-gold focus:ring-2 focus:ring-gold-200 focus:outline-none transition-colors"
                    />
                  </div>
                </>
              )}

              <div>
                <label htmlFor="request" className="block text-sm font-body font-medium text-oak mb-2">
                  Your Prayer Request
                </label>
                <textarea
                  id="request"
                  required
                  rows={6}
                  value={form.request}
                  onChange={(e) => setForm({ ...form, request: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border-2 border-limestone-200 font-body text-oak focus:border-gold focus:ring-2 focus:ring-gold-200 focus:outline-none transition-colors resize-y"
                  placeholder="Share what is on your heart..."
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-primary w-full py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "loading" ? "Submitting..." : "Submit Prayer Request"}
              </button>

              <p className="text-xs text-oak-400 font-body text-center">
                All prayer requests are confidential and will not be shared publicly.
              </p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
