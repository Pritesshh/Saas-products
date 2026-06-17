import { motion } from 'framer-motion'
import { ArrowRight, Play, CheckCircle2, Clock, FileText, IndianRupee, AlertTriangle } from 'lucide-react'

const stats = [
  { label: 'Total Revenue', value: '₹2,45,800', icon: IndianRupee, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100' },
  { label: 'Paid', value: '₹1,92,300', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100' },
  { label: 'Pending', value: '₹38,500', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
  { label: 'Overdue', value: '₹15,000', icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-50', border: 'border-red-100' },
]

const recentInvoices = [
  { client: 'Acme Corp', amount: '₹45,000', status: 'Paid', date: 'Jun 12' },
  { client: 'TechStart Inc', amount: '₹28,500', status: 'Pending', date: 'Jun 10' },
  { client: 'Design Studio', amount: '₹15,000', status: 'Paid', date: 'Jun 8' },
  { client: 'Green Foods', amount: '₹32,000', status: 'Overdue', date: 'Jun 5' },
  { client: 'WebFlow Agency', amount: '₹18,750', status: 'Paid', date: 'Jun 3' },
]

const statusColors = {
  Paid: 'bg-green-50 text-green-700 border border-green-200',
  Pending: 'bg-amber-50 text-amber-700 border border-amber-200',
  Overdue: 'bg-red-50 text-red-700 border border-red-200',
}

export default function Hero() {
  return (
    <section className="relative pt-32 lg:pt-40 pb-20 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-200 text-sm font-medium text-amber-700 mb-8"
          >
            <span>⭐</span>
            Looking for our first 50 Founding Members
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.08] mb-6"
          >
            Stop Chasing Clients
            <br />
            <span className="text-gray-400">for Payments.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg lg:text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Create professional invoices, track payments, manage clients, and stay organized—all from one beautiful dashboard built for freelancers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col items-center gap-6"
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#waitlist"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-black text-white font-semibold rounded-2xl hover:bg-gray-800 transition-all active:scale-95 text-base"
              >
                Become a Founding Member
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#dashboard"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 border border-border text-gray-700 font-semibold rounded-2xl hover:bg-gray-50 transition-all text-base"
              >
                <Play className="w-4 h-4" />
                See Dashboard
              </a>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-500"
            >
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                Free During Beta
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                No Credit Card Required
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                Built for Freelancers
              </span>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          id="dashboard"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="absolute -inset-4 bg-gradient-to-b from-gray-100/50 to-transparent rounded-3xl blur-2xl" />

          <div className="relative bg-white border border-border rounded-2xl shadow-card overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-3.5 border-b border-border bg-gray-50/50">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-gray-200" />
                <div className="w-3 h-3 rounded-full bg-gray-200" />
                <div className="w-3 h-3 rounded-full bg-gray-200" />
              </div>
              <div className="flex-1 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-white border border-border text-xs text-gray-400">
                  app.paypilot.in/dashboard
                </div>
              </div>
            </div>

            <div className="p-6 lg:p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold">Dashboard</h3>
                  <p className="text-sm text-gray-400">Welcome back, Rahul</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-black text-white text-sm font-medium rounded-xl">
                    + New Invoice
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                    className={`p-4 rounded-xl ${stat.bg} border ${stat.border}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">{stat.label}</span>
                      <stat.icon className={`w-4 h-4 ${stat.color}`} />
                    </div>
                    <div className="text-xl font-bold">{stat.value}</div>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2 border border-border rounded-xl overflow-hidden">
                  <div className="px-4 py-3 border-b border-border bg-gray-50/50 flex items-center justify-between">
                    <h4 className="text-sm font-semibold">Recent Invoices</h4>
                    <span className="text-xs text-gray-400">5 of 62</span>
                  </div>
                  <div className="divide-y divide-border">
                    {recentInvoices.map((inv, i) => (
                      <motion.div
                        key={inv.client}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.8 + i * 0.05 }}
                        className="flex items-center justify-between px-4 py-3 hover:bg-gray-50/50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                            <FileText className="w-4 h-4 text-gray-400" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">{inv.client}</p>
                            <p className="text-xs text-gray-400">{inv.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColors[inv.status]}`}>
                            {inv.status}
                          </span>
                          <span className="text-sm font-semibold">{inv.amount}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="border border-border rounded-xl overflow-hidden">
                  <div className="px-4 py-3 border-b border-border bg-gray-50/50">
                    <h4 className="text-sm font-semibold">Clients</h4>
                  </div>
                  <div className="p-4 space-y-3">
                    {[
                      { name: 'Acme Corp', status: 'Paid', color: 'bg-green-500' },
                      { name: 'TechStart Inc', status: 'Pending', color: 'bg-amber-500' },
                      { name: 'Design Studio', status: 'Paid', color: 'bg-green-500' },
                      { name: 'Green Foods', status: 'Overdue', color: 'bg-red-500' },
                      { name: 'WebFlow Agency', status: 'Paid', color: 'bg-green-500' },
                    ].map((client, i) => (
                      <motion.div
                        key={client.name}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 + i * 0.05 }}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-semibold text-gray-500">
                            {client.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                          </div>
                          <span className="text-sm font-medium">{client.name}</span>
                        </div>
                        <div className={`w-2 h-2 rounded-full ${client.color}`} />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
