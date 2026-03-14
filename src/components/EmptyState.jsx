import { motion } from 'framer-motion'
import { CalendarX, BarChart3, Users } from 'lucide-react'

export function EmptyState({ type = 'default', title, description }) {
  const icons = {
    leaves: CalendarX,
    stats: BarChart3,
    users: Users,
    default: CalendarX
  }

  const content = {
    leaves: {
      title: 'No leave requests found',
      description: 'When employees submit leave requests, they will appear here for review.',
      gradient: 'from-amber-100 to-orange-100',
      icon: 'text-amber-500'
    },
    stats: {
      title: 'No data available',
      description: 'Statistics will appear here once data is available.',
      gradient: 'from-blue-100 to-indigo-100',
      icon: 'text-blue-500'
    },
    users: {
      title: 'No users found',
      description: 'User data will appear here.',
      gradient: 'from-purple-100 to-pink-100',
      icon: 'text-purple-500'
    },
    default: {
      title: title || 'Nothing here yet',
      description: description || 'Content will appear here soon.',
      gradient: 'from-gray-100 to-slate-100',
      icon: 'text-gray-500'
    }
  }

  const Icon = icons[type] || icons.default
  const config = content[type] || content.default

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 px-4"
    >
      {/* Illustration */}
      <div className={`relative w-32 h-32 rounded-full bg-gradient-to-br ${config.gradient} flex items-center justify-center mb-6`}>
        <Icon className={`w-14 h-14 ${config.icon}`} />
        
        {/* Decorative elements */}
        <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center">
          <div className={`w-3 h-3 rounded-full ${config.icon.replace('text-', 'bg-')}`} />
        </div>
      </div>
      
      {/* Text */}
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        {config.title}
      </h3>
      <p className="text-gray-500 text-center max-w-md">
        {config.description}
      </p>
    </motion.div>
  )
}
