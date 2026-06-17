import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

const steps = [
  { label: 'Finish your project', emoji: '✅' },
  { label: 'Create invoice', emoji: '📄' },
  { label: 'Send to client', emoji: '📨' },
  { label: 'Track payment', emoji: '📊' },
  { label: 'Get paid', emoji: '💰' },
]

export default function Solution() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4"
          >
            How PayPilot Works
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl lg:text-5xl font-bold tracking-tight mb-6"
          >
            From project done
            <br />
            <span className="text-gray-400">to money in your account.</span>
          </motion.h2>
        </div>

        <div className="max-w-md mx-auto">
          <div className="space-y-0">
            {steps.map((step, i) => (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white border border-border hover:shadow-card transition-all">
                  <span className="text-2xl">{step.emoji}</span>
                  <span className="text-base font-semibold">{step.label}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className="flex justify-center py-1">
                    <ArrowDown className="w-4 h-4 text-gray-300" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-gray-400 text-sm font-medium">
            <span>No spreadsheets.</span>
            <span>No manual follow-ups.</span>
            <span>No chaos.</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
