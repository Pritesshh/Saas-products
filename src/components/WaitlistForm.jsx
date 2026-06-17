import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, ChevronDown } from "lucide-react";
import { supabase } from "../lib/supabase";

const challenges = [
  "Late Payments",
  "Tracking Payments",
  "GST",
  "Manual Work",
  "Client Management",
  "Something Else",
];

export default function WaitlistForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    challenge: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email) return;

    setLoading(true);
    setErrorMessage("");

    const { error } = await supabase.from("waitlist").insert([
      {
        name: form.name || null,
        email: form.email,
        challenge: form.challenge || null,
      },
    ]);

    setLoading(false);

    if (error) {
      if (error.code === "23505") {
        setErrorMessage("You're already on the waitlist.");
      } else {
        setErrorMessage(error.message);
      }
      return;
    }

    setSubmitted(true);

    setForm({
      name: "",
      email: "",
      challenge: "",
    });
  };

  return (
    <section
      id="waitlist"
      className="py-20 lg:py-28 bg-black text-white"
    >
      <div className="max-w-2xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4"
          >
            Early Access
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl lg:text-5xl font-bold tracking-tight mb-6"
          >
            Join the Waitlist
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400"
          >
            Be the first to know when we launch. No spam, ever.
          </motion.p>
        </div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-green-400" />
            </div>

            <h3 className="text-2xl font-bold mb-3">
              You're officially on the waitlist.
            </h3>

            <p className="text-gray-400">
              We'll invite you before public launch.
            </p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Name <span className="text-gray-500">(optional)</span>
              </label>

              <input
                type="text"
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                placeholder="Rahul Sharma"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/30 transition-all text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email <span className="text-red-400">*</span>
              </label>

              <input
                type="email"
                required
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
                placeholder="rahul@example.com"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/30 transition-all text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                What's your biggest invoicing challenge?
              </label>

              <div className="relative">
                <select
                  value={form.challenge}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      challenge: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/30 transition-all text-sm appearance-none cursor-pointer"
                >
                  <option value="" className="bg-black">
                    Select a challenge...
                  </option>

                  {challenges.map((c) => (
                    <option
                      key={c}
                      value={c}
                      className="bg-black"
                    >
                      {c}
                    </option>
                  ))}
                </select>

                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {errorMessage && (
              <p className="text-center text-sm text-red-400">
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-white text-black font-semibold rounded-xl hover:bg-gray-100 transition-all active:scale-[0.98] text-sm disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              {loading ? "Joining..." : "Join the Waitlist"}
            </button>

            <p className="text-center text-xs text-gray-500 mt-4">
              No credit card required. No spam. Unsubscribe anytime.
            </p>
          </motion.form>
        )}
      </div>
    </section>
  );
}