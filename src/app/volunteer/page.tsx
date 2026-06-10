"use client";

import { useState } from "react";
import { FormSuccess, FormError } from "@/components/FormStatus";

export default function VolunteerPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    skills: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/volunteer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
      setForm({ name: "", email: "", phone: "", skills: "", message: "" });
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
            Volunteer for the Chapel in Alice
          </h1>
          <p className="mt-4 text-limestone-200 font-body text-lg max-w-2xl leading-relaxed">
            This chapel gets built by people showing up. Tell us how you want
            to help.
          </p>
        </div>
      </section>

      <section className="section-padding bg-limestone-50">
        <div className="container-narrow">
          {status === "success" ? (
            <FormSuccess message="Thank you for volunteering. We will be in touch soon." />
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {status === "error" && <FormError message={errorMsg} />}

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="vol-name" className="block text-sm font-body font-medium text-oak mb-2">
                    Name
                  </label>
                  <input
                    id="vol-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border-2 border-limestone-200 font-body text-oak focus:border-gold focus:ring-2 focus:ring-gold-200 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="vol-email" className="block text-sm font-body font-medium text-oak mb-2">
                    Email
                  </label>
                  <input
                    id="vol-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border-2 border-limestone-200 font-body text-oak focus:border-gold focus:ring-2 focus:ring-gold-200 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="vol-phone" className="block text-sm font-body font-medium text-oak mb-2">
                  Phone (optional)
                </label>
                <input
                  id="vol-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border-2 border-limestone-200 font-body text-oak focus:border-gold focus:ring-2 focus:ring-gold-200 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="vol-skills" className="block text-sm font-body font-medium text-oak mb-2">
                  Skills or Experience
                </label>
                <input
                  id="vol-skills"
                  type="text"
                  placeholder="Construction, fundraising, community organizing, etc."
                  value={form.skills}
                  onChange={(e) => setForm({ ...form, skills: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border-2 border-limestone-200 font-body text-oak focus:border-gold focus:ring-2 focus:ring-gold-200 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="vol-message" className="block text-sm font-body font-medium text-oak mb-2">
                  How would you like to help?
                </label>
                <textarea
                  id="vol-message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border-2 border-limestone-200 font-body text-oak focus:border-gold focus:ring-2 focus:ring-gold-200 focus:outline-none transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-primary w-full py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "loading" ? "Submitting..." : "Sign Up to Volunteer"}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
