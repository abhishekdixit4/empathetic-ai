import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle, ChevronDown, Mail, MapPin, Phone, Send } from "lucide-react";
import Navbar from "@/components/Navbar";

const faqs = [
  {
    q: "Is Empathia AI a replacement for therapy?",
    a: "No. It is a supportive wellness companion and not a licensed clinical service.",
  },
  {
    q: "How is privacy handled?",
    a: "Your conversations are private and secure, with strict attention to safe data practices.",
  },
  {
    q: "What type of suggestions does the AI provide?",
    a: "It offers practical ideas such as breathing exercises, journaling prompts, and grounding methods.",
  },
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const web3FormsAccessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    if (!web3FormsAccessKey) {
      setSubmitError("Contact form is not configured yet. Add VITE_WEB3FORMS_ACCESS_KEY in .env.");
      return;
    }

    setSubmitError("");
    setIsSending(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsAccessKey,
          subject: "New contact enquiry - Empathia AI",
          from_name: "Empathia AI Contact Form",
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });

      const result = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to submit form.");
      }

      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 4000);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong while sending.";
      setSubmitError(message);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto grid gap-8 px-4 pb-16 pt-28 lg:grid-cols-2">
        <motion.form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-white/20 bg-white/10 p-8 shadow-card backdrop-blur-2xl space-y-5"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-heading text-3xl font-bold text-foreground">Contact Us</h1>
          <p className="text-sm text-muted-foreground">
            Share your thoughts, partnership ideas, or product feedback.
          </p>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="h-11 w-full rounded-2xl border border-white/20 bg-black/20 px-4 text-sm text-foreground outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/40"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="h-11 w-full rounded-2xl border border-white/20 bg-black/20 px-4 text-sm text-foreground outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/40"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Message</label>
            <textarea
              rows={5}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-2xl border border-white/20 bg-black/20 px-4 py-3 text-sm text-foreground outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/40"
            />
          </div>
          <button
            type="submit"
            disabled={isSending}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-primary text-primary-foreground transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <Send size={16} /> {isSending ? "Sending..." : "Send Message"}
          </button>
          {submitError && <p className="text-sm text-destructive">{submitError}</p>}
          <AnimatePresence>
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 text-sm text-wellness-green"
              >
                <CheckCircle size={16} />
                Message sent. We will get back to you shortly.
              </motion.div>
            )}
          </AnimatePresence>
        </motion.form>

        <section className="rounded-3xl border border-white/20 bg-white/10 p-8 shadow-card backdrop-blur-2xl">
          <h2 className="text-2xl font-semibold text-foreground">Support Details</h2>
          <div className="mt-4 grid gap-3">
            <div className="rounded-2xl border border-white/15 bg-black/20 p-4">
              <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Phone size={16} /> Phone
              </p>
              <p className="mt-1 text-sm text-muted-foreground">9301726798</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-black/20 p-4">
              <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                <MapPin size={16} /> Address
              </p>
              <p className="mt-1 text-sm text-muted-foreground">DCC AISHWARYA</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-black/20 p-4">
              <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Mail size={16} /> Support Mail
              </p>
              <p className="mt-1 text-sm text-muted-foreground">abhishekdixit597@gmail.com</p>
            </div>
          </div>

          <h2 className="mt-8 text-2xl font-semibold text-foreground">FAQ</h2>
          <div className="mt-4 space-y-3">
            {faqs.map((faq, i) => (
              <div key={faq.q} className="rounded-2xl border border-white/15 bg-black/20">
                <button
                  type="button"
                  className="flex w-full items-center justify-between px-4 py-3 text-left"
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                >
                  <span className="text-sm font-medium text-foreground">{faq.q}</span>
                  <ChevronDown
                    size={16}
                    className={`text-muted-foreground transition ${expandedFaq === i ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {expandedFaq === i && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden px-4 pb-4 text-sm text-muted-foreground"
                    >
                      {faq.a}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8 px-4">
        <div className="container mx-auto text-center text-muted-foreground text-sm">
          © 2026 Empathia AI. Supporting mental wellness through empathetic technology.
        </div>
      </footer>
    </div>
  );
};

export default Contact;
