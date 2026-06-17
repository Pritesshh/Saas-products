import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

const oldWay = [
  'Open Excel',
  'Copy last month\'s invoice',
  'Rename the PDF',
  'Attach in Gmail',
  'Send manual follow-up',
  'Forget about it',
]

const newWay = [
  'Create in PayPilot',
  'Send with one click',
  'Track in real time',
  'Get paid',
]

export default function Comparison() {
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
            Comparison
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl lg:text-5xl font-bold tracking-tight mb-6"
          >
            Stop managing invoices
            <br />
            <span className="text-gray-400">like this.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl border border-red-100 bg-red-50/30"
          >
            <h3 className="text-sm font-bold text-red-600 uppercase tracking-wider mb-6">The Old Way</h3>
            <div className="space-y-0">
              {oldWay.map((step, i) => (
                <div key={step}>
                  <div className="flex items-center gap-3 py-3">
                    <span className="w-6 h-6 rounded-full bg-red-100 text-red-500 text-xs font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-sm text-gray-600">{step}</span>
                  </div>
                  {i < oldWay.length - 1 && (
                    <div className="flex justify-start pl-3">
                      <ArrowDown className="w-3 h-3 text-red-200" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl border border-green-100 bg-green-50/30"
          >
            <h3 className="text-sm font-bold text-green-600 uppercase tracking-wider mb-6">The PayPilot Way</h3>
            <div className="space-y-0">
              {newWay.map((step, i) => (
                <div key={step}>
                  <div className="flex items-center gap-3 py-3">
                    <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 text-xs font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-sm font-medium text-gray-700">{step}</span>
                  </div>
                  {i < newWay.length - 1 && (
                    <div className="flex justify-start pl-3">
                      <ArrowDown className="w-3 h-3 text-green-200" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
