import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function NavCard({ 
  title, 
  description, 
  icon: Icon, 
  onClick, 
  gradient = "from-blue-500 to-indigo-600",
  delay = 0 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02, y: -4 }}
      className="group relative overflow-hidden bg-white rounded-2xl shadow-lg shadow-gray-100/50 border border-gray-100 cursor-pointer"
      onClick={onClick}
    >
      {/* Gradient Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
      
      <div className="relative p-8">
        {/* Icon */}
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-5 shadow-lg`}>
          <Icon className="w-7 h-7 text-white" />
        </div>
        
        {/* Content */}
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
          {title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-4">
          {description}
        </p>
        
        {/* Arrow indicator */}
        <div className="flex items-center text-indigo-600 font-medium text-sm">
          <span>Explore</span>
          <motion.span
            className="ml-2"
            initial={{ x: 0 }}
            whileHover={{ x: 4 }}
          >
            <ArrowRight className="w-4 h-4" />
          </motion.span>
        </div>
      </div>
      
      {/* Decorative corner */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/30 to-transparent rounded-bl-full" />
    </motion.div>
  )
}
