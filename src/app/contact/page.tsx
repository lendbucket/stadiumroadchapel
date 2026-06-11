"use client";

import { useState } from "react";
import { SITE_NAME, ADDRESS, CONTACT_EMAIL } from "@/lib/constants";
import { FormSuccess, FormError } from "@/components/FormStatus";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    subscribe: false,
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
      setForm({ name: "", email: "", message: "", subscribe: false });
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
            Contact Stadium Road Chapel in Alice, TX
          </h1>
          <p className="mt-4 text-limestone-200 font-body text-lg max-w-2xl leading-relaxed">
            Have a question, want to get involved, or just want to say hello?
            We would like to hear from you.
          </p>
        </div>
      </section>

      <section className="section-padding bg-limestone-50">
        <div className="container-wide">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            <div className="lg:col-span-3">
              {status === "success" ? (
                <FormSuccess message="Thank you for reaching out. We will get back to you soon." />
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {status === "error" && <FormError message={errorMsg} />}

                  <div>
                    <label htmlFor="name" className="block text-sm font-body font-medium text-oak mb-2">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border-2 border-limestone-200 font-body text-oak focus:border-gold focus:ring-2 focus:ring-gold-200 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-body font-medium text-oak mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border-2 border-limestone-200 font-body text-oak focus:border-gold focus:ring-2 focus:ring-gold-200 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-body font-medium text-oak mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border-2 border-limestone-200 font-body text-oak focus:border-gold focus:ring-2 focus:ring-gold-200 focus:outline-none transition-colors resize-y"
                    />
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      id="subscribe"
                      type="checkbox"
                      checked={form.subscribe}
                      onChange={(e) => setForm({ ...form, subscribe: e.target.checked })}
                      className="mt-1 h-4 w-4 rounded border-limestone-300 text-gold focus:ring-gold-200"
                    />
                    <label htmlFor="subscribe" className="text-sm font-body text-oak-500">
                      Sign me up for email updates about the chapel build
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="btn-primary w-full py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === "loading" ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-2">
              <div className="bg-sand-100 rounded-2xl p-6 sm:p-8 border border-sand-200">
                <h2 className="font-display text-xl font-semibold text-oak mb-4">
                  Other Ways to Reach Us
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-body font-semibold text-oak text-sm">Email</h3>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-gold-600 hover:text-gold-700 font-body text-sm"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                  <div>
                    <h3 className="font-body font-semibold text-oak text-sm">Mail</h3>
                    <address className="not-italic text-oak-500 font-body text-sm">
                      {SITE_NAME}
                      <br />
                      {ADDRESS.street}
                      <br />
                      {ADDRESS.city}, {ADDRESS.state} {ADDRESS.zip}
                    </address>
                  </div>
                </div>
              </div>

              <div className="bg-sand-100 rounded-2xl p-6 sm:p-8 border border-sand-200 mt-6">
                <h2 className="font-display text-xl font-semibold text-oak mb-4">
                  Email Updates
                </h2>
                <p className="text-oak-500 font-body text-sm leading-relaxed mb-4">
                  Want to follow the build without filling out a full form?
                  Just enter your email below.
                </p>
                <SubscribeForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) throw new Error();
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return <FormSuccess message="You are signed up. We will keep you posted." />;
  }

  return (
    <form onSubmit={handleSubscribe} className="space-y-3">
      {status === "error" && <FormError message="Something went wrong. Please try again." />}
      <input
        type="email"
        required
        placeholder="your@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full px-4 py-3 rounded-lg border-2 border-limestone-200 font-body text-oak text-sm focus:border-gold focus:ring-2 focus:ring-gold-200 focus:outline-none transition-colors"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-secondary w-full text-sm py-2.5 disabled:opacity-50"
      >
        {status === "loading" ? "Signing up..." : "Sign Up for Updates"}
      </button>
    </form>
  );
}
