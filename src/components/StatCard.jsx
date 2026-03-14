import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

export function StatCard({ 
  title, 
  value, 
  icon: Icon, 
  trend = null,
  color = 'indigo',
  delay = 0 
}) {
  const colorClasses = {
    indigo: { bg: 'bg-indigo-50', icon: 'from-indigo-500 to-purple-600', text: 'text-indigo-600' },
    emerald: { bg: 'bg-emerald-50', icon: 'from-emerald-500 to-teal-600', text: 'text-emerald-600' },
    amber: { bg: 'bg-amber-50', icon: 'from-amber-500 to-orange-600', text: 'text-amber-600' },
    rose: { bg: 'bg-rose-50', icon: 'from-rose-500 to-pink-600', text: 'text-rose-600' },
    blue: { bg: 'bg-blue-50', icon: 'from-blue-500 to-cyan-600', text: 'text-blue-600' }
  }

  const colors = colorClasses[color] || colorClasses.indigo

  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus
  const trendColor = trend === 'up' ? 'text-emerald-500' : trend === 'down' ? 'text-rose-500' : 'text-gray-400'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
      className="relative overflow-hidden bg-white rounded-2xl shadow-lg shadow-gray-100/50 border border-gray-100 p-6"
    >
      {/* Background decoration */}
      <div className={`absolute top-0 right-0 w-24 h-24 ${colors.bg} rounded-bl-full -mr-4 -mt-4`} />
      
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colors.icon} flex items-center justify-center shadow-lg`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          
          {trend && (
            <div className={`flex items-center gap-1 ${trendColor}`}>
              <TrendIcon className="w-4 h-4" />
              <span className="text-sm font-medium">{trend === 'up' ? '+' : trend === 'down' ? '-' : ''}</span>
            </div>
          )}
        </div>
        
        <div className="space-y-1">
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          <p className={`text-sm font-medium ${colors.text}`}>{title}</p>
        </div>
      </div>
    </motion.div>
  )
}
