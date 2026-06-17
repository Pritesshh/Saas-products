import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'

const benefits = [
  'Free During Beta',
  'Lifetime Founder Pricing',
  'Early Access to New Features',
  'Direct Access to the Founder',
  'Unlimited Invoices',
  'GST Support',
  'UPI QR Codes',
  'Client Management',
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-28 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4"
          >
            Founder Plan
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl lg:text-5xl font-bold tracking-tight mb-6"
          >
            Join as a Founding Member.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-500"
          >
            Get lifetime access at the best price. Limited to the first 50 members.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="max-w-lg mx-auto"
        >
          <div className="relative p-8 rounded-2xl border-2 border-black bg-white shadow-card-hover">
            <div className="absolute -top-3 left-6 px-3 py-1 bg-black text-white text-xs font-bold rounded-full">
              Founding Member
            </div>

            <h3 className="text-lg font-bold mb-2">Founder Plan</h3>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-4xl font-bold">Free</span>
              <span className="text-sm text-gray-400">during beta</span>
            </div>
            <p className="text-sm text-gray-500 mb-8">No credit card required. Ever.</p>

            <ul className="space-y-3 mb-8">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3 text-sm">
                  <Check className="w-4 h-4 text-green-600 shrink-0" />
                  <span className="text-gray-600">{benefit}</span>
                </li>
              ))}
            </ul>

            <a
              href="#waitlist"
              className="flex items-center justify-center gap-2 w-full py-3.5 bg-black text-white font-semibold text-sm rounded-xl hover:bg-gray-800 transition-all active:scale-[0.98]"
            >
              Reserve My Spot
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
