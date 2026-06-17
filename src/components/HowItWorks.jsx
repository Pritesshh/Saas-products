import { motion } from 'framer-motion'
import { UserPlus, FileText, Send, CheckCircle } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: UserPlus,
    title: 'Create your profile',
    description: 'Add your business name, GST details, and logo. Takes less than a minute.',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Generate invoices',
    description: 'Pick a template, add items, and let PayPilot handle the math.',
  },
  {
    number: '03',
    icon: Send,
    title: 'Send to clients',
    description: 'Email directly or share a payment link with an embedded UPI QR code.',
  },
  {
    number: '04',
    icon: CheckCircle,
    title: 'Get paid',
    description: 'Track every payment in real time. Know exactly who owes you.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4"
          >
            Getting Started
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl lg:text-5xl font-bold tracking-tight mb-6"
          >
            Up and running in minutes.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-500"
          >
            No long setup. No complicated onboarding. Just start invoicing.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative text-center"
            >
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-px bg-border" />
              )}
              <div className="relative w-20 h-20 rounded-2xl bg-gray-50 border border-border flex items-center justify-center mx-auto mb-6 hover:scale-105 transition-transform">
                <step.icon className="w-8 h-8 text-black" strokeWidth={1.5} />
                <span className="absolute -top-2 -right-2 w-6 h-6 bg-black text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {step.number}
                </span>
              </div>
              <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
