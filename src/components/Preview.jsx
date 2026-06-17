import { motion } from 'framer-motion'

const templates = [
  {
    name: 'Minimal',
    accent: '#000000',
    items: ['Web Development', 'UI Design', 'Consulting'],
  },
  {
    name: 'Professional',
    accent: '#2563eb',
    items: ['Logo Design', 'Brand Strategy', 'Social Media'],
  },
  {
    name: 'Creative',
    accent: '#7c3aed',
    items: ['Photography', 'Video Editing', 'Motion Graphics'],
  },
]

export default function Preview() {
  return (
    <section id="preview" className="py-20 lg:py-28 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4"
          >
            Templates
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl lg:text-5xl font-bold tracking-tight mb-6"
          >
            Invoices that look as good
            <br />
            <span className="text-gray-400">as your work.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {templates.map((template, i) => (
            <motion.div
              key={template.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group"
            >
              <div className="relative bg-white border border-border rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all hover:-translate-y-1">
                <div className="p-5 border-b border-border" style={{ borderTop: `3px solid ${template.accent}` }}>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: template.accent }}>
                        {template.name}
                      </div>
                      <div className="text-lg font-bold">PayPilot</div>
                    </div>
                    <div className="text-right text-xs text-gray-400">
                      <div>INV-2026-001</div>
                      <div>Jun 16, 2026</div>
                    </div>
                  </div>

                  <div className="flex justify-between text-xs text-gray-500 mb-4">
                    <div>
                      <div className="font-semibold text-black mb-1">Bill To</div>
                      <div>Acme Corp</div>
                      <div>Mumbai, India</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-black mb-1">Amount</div>
                      <div className="text-lg font-bold">₹45,000</div>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <div className="space-y-2 mb-4">
                    {template.items.map((item) => (
                      <div key={item} className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">{item}</span>
                        <span className="font-medium">₹15,000</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-3 border-t border-border flex justify-between text-sm font-bold">
                    <span>Total</span>
                    <span>₹45,000</span>
                  </div>
                </div>
              </div>
              <p className="text-center text-sm font-medium text-gray-400 mt-4">{template.name} Template</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
