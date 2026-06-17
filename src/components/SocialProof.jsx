import { motion } from 'framer-motion'
import { Rocket, Users, Sparkles } from 'lucide-react'

export default function SocialProof() {
  return (
    <section className="py-16 lg:py-20 border-t border-border">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Rocket, label: 'Launching Soon', description: 'Be among the first to experience PayPilot.' },
            { icon: Users, label: 'First 50 Founders', description: 'Help shape the future of invoicing for freelancers.' },
            { icon: Sparkles, label: 'Built by a Founder', description: 'Created by someone who actually freelances.' },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-gray-50 border border-border flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-5 h-5 text-black" />
              </div>
              <h3 className="text-base font-semibold mb-1">{item.label}</h3>
              <p className="text-sm text-gray-500">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
