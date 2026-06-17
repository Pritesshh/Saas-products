import { motion } from 'framer-motion'
import { Clock, FileText, Search, Calculator, MessageSquare, Users } from 'lucide-react'

const problems = [
  {
    icon: Clock,
    title: 'Late client payments',
    description: 'You finished the work weeks ago. The invoice is sent. And you\'re still waiting.',
  },
  {
    icon: FileText,
    title: 'Manual invoice creation every month',
    description: 'Opening the same Word doc, retyping the same details, fixing the same formatting. Every. Single. Time.',
  },
  {
    icon: Search,
    title: 'Losing track of unpaid invoices',
    description: 'Which clients owe you? How much? For how long? You stopped checking.',
  },
  {
    icon: Calculator,
    title: 'Confusing GST calculations',
    description: 'CGST, SGST, IGST. One wrong number and your filing is off.',
  },
  {
    icon: MessageSquare,
    title: 'Searching old invoice PDFs',
    description: 'Digging through Gmail threads and WhatsApp chats to find that one invoice from 6 months ago.',
  },
  {
    icon: Users,
    title: 'Clients scattered everywhere',
    description: 'Some in Excel. Some in WhatsApp. Some just in your head. Nothing is organized.',
  },
]

export default function Problem() {
  return (
    <section className="py-20 lg:py-28 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4"
          >
            Sound Familiar?
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl lg:text-5xl font-bold tracking-tight mb-6"
          >
            Freelancing is hard.
            <br />
            <span className="text-gray-400">Invoicing shouldn't be.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-500"
          >
            You became a freelancer to do great work. Not to chase payments and wrestle with spreadsheets.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((problem, i) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="p-6 rounded-2xl bg-white border border-border hover:shadow-card-hover transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <problem.icon className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{problem.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{problem.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
