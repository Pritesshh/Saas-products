import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'Who is PayPilot for?',
    answer: 'PayPilot is built for freelancers, agencies, consultants, creators, and small businesses who want a simple, professional way to create invoices and get paid faster.',
  },
  {
    question: 'Is GST supported?',
    answer: 'Yes. PayPilot handles automatic GST calculations including CGST, SGST, and IGST. Just enter your GSTIN and the system does the rest.',
  },
  {
    question: 'Can I export PDFs?',
    answer: 'Absolutely. Every invoice can be exported as a professional PDF with one click, ready to send via email or share directly.',
  },
  {
    question: 'Is there a free plan?',
    answer: 'Yes. During our beta period, PayPilot is completely free. Founding members will get lifetime access at the best available price.',
  },
  {
    question: 'When will it launch?',
    answer: 'We are launching in early access soon. Join the waitlist to be among the first to use PayPilot and help shape the product.',
  },
  {
    question: 'Will recurring invoices be available?',
    answer: 'Yes. Recurring invoices are on our roadmap and will be available to founding members during the beta period.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="faq" className="py-20 lg:py-28 bg-gray-50/50">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4"
          >
            FAQ
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl lg:text-5xl font-bold tracking-tight"
          >
            Questions? Answered.
          </motion.h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="border border-border rounded-xl bg-white overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50/50 transition-colors"
              >
                <span className="text-sm font-semibold pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-gray-400 shrink-0 transition-transform duration-300 ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-4 text-sm text-gray-500 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
