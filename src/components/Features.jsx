import { motion } from 'framer-motion'
import {
  FileText, Receipt, QrCode, Users, Layout, Repeat,
  TrendingUp, Download, Mail, BarChart3, Smartphone
} from 'lucide-react'

const features = [
  { icon: FileText, title: 'Create invoices in under 60 seconds', description: 'Smart templates and auto-fill mean no more retyping the same details.' },
  { icon: Receipt, title: 'GST handled automatically', description: 'CGST, SGST, IGST — calculated correctly every time. Zero manual work.' },
  { icon: QrCode, title: 'Clients pay instantly with UPI', description: 'Embedded QR codes mean no more waiting for bank transfers.' },
  { icon: Users, title: 'Every client, one place', description: 'No more scattered contacts across WhatsApp, Gmail, and Excel.' },
  { icon: Layout, title: 'Look professional from invoice one', description: 'Clean, branded templates that make you look like a real business.' },
  { icon: Repeat, title: 'Never recreate the same invoice', description: 'Set up recurring invoices and let PayPilot handle the rest.' },
  { icon: TrendingUp, title: 'Know exactly who has paid', description: 'Real-time status for every invoice — paid, pending, or overdue.' },
  { icon: Download, title: 'Send invoices your clients trust', description: 'Professional PDFs that look polished and get paid faster.' },
  { icon: Mail, title: 'One-click email delivery', description: 'Send invoices directly from PayPilot. No copy-pasting into Gmail.' },
  { icon: BarChart3, title: 'See your revenue at a glance', description: 'Revenue trends, outstanding dues, and client insights in one view.' },
  { icon: Smartphone, title: 'Works on your phone too', description: 'Create and manage invoices from your phone between meetings.' },
]

export default function Features() {
  return (
    <section id="features" className="py-20 lg:py-28 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4"
          >
            Everything You Need
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl lg:text-5xl font-bold tracking-tight mb-6"
          >
            Built to save you hours.
            <br />
            <span className="text-gray-400">Not to impress you with features.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group p-6 rounded-2xl bg-white border border-border hover:border-gray-300 hover:shadow-card-hover transition-all cursor-default"
            >
              <div className="w-11 h-11 rounded-xl bg-gray-50 border border-border flex items-center justify-center mb-4 group-hover:bg-black group-hover:border-black transition-all">
                <feature.icon className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-base font-semibold mb-1.5">{feature.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
