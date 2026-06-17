import { motion } from 'framer-motion'
import { Clock, TrendingDown, Star, Shield, Smile } from 'lucide-react'

const reasons = [
  {
    icon: Clock,
    title: 'Save hours every month',
    description: 'Stop spending your evenings on invoices. Create and send in under a minute.',
  },
  {
    icon: TrendingDown,
    title: 'Get paid faster',
    description: 'UPI QR codes and payment links mean clients pay instantly. No more chasing.',
  },
  {
    icon: Star,
    title: 'Look professional',
    description: 'Clean, branded invoices that make you look like a real business from day one.',
  },
  {
    icon: Shield,
    title: 'Never lose an invoice',
    description: 'Everything stored in the cloud, searchable and accessible from anywhere.',
  },
  {
    icon: Smile,
    description: 'No learning curve. If you can send an email, you can use PayPilot.',
    title: 'Dead simple to use',
  },
]

export default function WhyChooseUs() {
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
            Why PayPilot
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl lg:text-5xl font-bold tracking-tight mb-6"
          >
            Built for people who'd rather
            <br />
            <span className="text-gray-400">do actual work.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex gap-4 p-5 rounded-2xl bg-white border border-border hover:shadow-card transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-black flex items-center justify-center shrink-0">
                <reason.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-semibold mb-1">{reason.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
