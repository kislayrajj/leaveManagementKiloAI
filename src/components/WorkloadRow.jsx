import { motion } from 'framer-motion'
import { Building2, Users, Clock, CheckCircle } from 'lucide-react'
import { RiskBadge } from './RiskBadge'

export function WorkloadRow({ team, pending, approved, capacity, index = 0 }) {
  const total = pending + approved
  const utilizationPercent = Math.round((total / capacity) * 100)
  
  // Determine risk level based on utilization
  const getRiskLevel = (percent) => {
    if (percent >= 60) return 'high'
    if (percent >= 40) return 'medium'
    return 'low'
  }
  
  const riskLevel = getRiskLevel(utilizationPercent)
  
  const getBarColor = (level) => {
    switch (level) {
      case 'high': return 'from-rose-500 to-orange-500'
      case 'medium': return 'from-amber-500 to-yellow-500'
      default: return 'from-emerald-500 to-teal-500'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="bg-white rounded-2xl p-5 shadow-lg shadow-gray-100/50 border border-gray-100 hover:shadow-xl transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
            <Building2 className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{team}</h3>
            <p className="text-xs text-gray-500 flex items-center gap-1">
              <Users className="w-3 h-3" />
              {capacity} team members
            </p>
          </div>
        </div>
        <RiskBadge level={riskLevel} />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="text-center p-2 bg-rose-50 rounded-xl">
          <p className="text-lg font-bold text-rose-600">{pending}</p>
          <p className="text-xs text-rose-600">Pending</p>
        </div>
        <div className="text-center p-2 bg-emerald-50 rounded-xl">
          <p className="text-lg font-bold text-emerald-600">{approved}</p>
          <p className="text-xs text-emerald-600">Approved</p>
        </div>
        <div className="text-center p-2 bg-gray-50 rounded-xl">
          <p className="text-lg font-bold text-gray-600">{utilizationPercent}%</p>
          <p className="text-xs text-gray-500">Utilization</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            Pending
          </span>
          <span className="flex items-center gap-1">
            <CheckCircle className="w-3 h-3" />
            Approved
          </span>
        </div>
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden flex">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(pending / capacity) * 100}%` }}
            transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
            className="h-full bg-gradient-to-r from-rose-400 to-orange-400 rounded-l-full"
          />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(approved / capacity) * 100}%` }}
            transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
            className="h-full bg-gradient-to-r from-emerald-400 to-teal-400"
          />
        </div>
      </div>

      {/* Risk Message */}
      {riskLevel === 'high' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-4 p-3 bg-rose-50 border border-rose-200 rounded-xl"
        >
          <p className="text-xs text-rose-700">
            ⚠️ <strong>High workload risk:</strong> {pending} pending + {approved} approved leaves 
            may impact sprint delivery. Consider reviewing approvals.
          </p>
        </motion.div>
      )}
    </motion.div>
  )
}

export function WorkloadLegend() {
  return (
    <div className="flex items-center gap-6 text-xs text-gray-500">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-gradient-to-r from-rose-400 to-orange-400" />
        <span>Pending</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400" />
        <span>Approved</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-medium text-gray-700">Risk:</span>
        <span className="text-rose-600">≥60% = High</span>
        <span className="text-amber-600">40-59% = Medium</span>
        <span className="text-emerald-600">&lt;40% = Low</span>
      </div>
    </div>
  )
}
