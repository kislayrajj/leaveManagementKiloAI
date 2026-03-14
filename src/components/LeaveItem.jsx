import { motion } from 'framer-motion'
import { Calendar, User, Mail, CheckCircle, Clock, XCircle } from 'lucide-react'
import { StatusChip } from './StatusChip'
import { PrimaryButton } from './PrimaryButton'

export function LeaveItem({ leave, onApprove, isApproving, index = 0 }) {
  const days = Math.ceil(
    (new Date(leave.to) - new Date(leave.from)) / (1000 * 60 * 60 * 24)
  ) + 1

  const StatusIcon = leave.status === 'approved' 
    ? CheckCircle 
    : leave.status === 'rejected' 
      ? XCircle 
      : Clock

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ scale: 1.01, y: -2 }}
      className="group bg-white rounded-2xl shadow-lg shadow-gray-100/50 border border-gray-100 p-6 hover:shadow-xl hover:border-gray-200 transition-all duration-300"
    >
      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
        {/* User Info */}
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center flex-shrink-0">
            <span className="text-lg font-bold text-indigo-600">
              {leave.user.charAt(0)}
            </span>
          </div>
          
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-gray-900 truncate group-hover:text-indigo-600 transition-colors">
              {leave.user}
            </h3>
            <div className="flex items-center gap-3 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5" />
                {leave.email}
              </span>
              {leave.team && (
                <span className="px-2 py-0.5 bg-gray-100 rounded-full text-xs">
                  {leave.team}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Date & Type */}
        <div className="flex items-center gap-4 lg:gap-6">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span>{leave.from}</span>
            <span className="text-gray-400">→</span>
            <span>{leave.to}</span>
            <span className="px-2 py-0.5 bg-gray-100 rounded-full text-xs text-gray-500">
              {days} day{days > 1 ? 's' : ''}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <StatusChip status={leave.type} size="sm" />
            <StatusChip status={leave.status} size="sm" />
          </div>

          {/* Action */}
          {leave.status === 'pending' && (
            <PrimaryButton
              onClick={() => onApprove(leave.id)}
              loading={isApproving}
              variant="success"
              className="px-4 py-2 text-sm"
            >
              Approve
            </PrimaryButton>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
        <span>Created: {leave.createdAt}</span>
        <div className="flex items-center gap-1">
          <StatusIcon className={`w-4 h-4 ${
            leave.status === 'approved' ? 'text-emerald-500' : 
            leave.status === 'rejected' ? 'text-rose-500' : 'text-amber-500'
          }`} />
          <span className={
            leave.status === 'approved' ? 'text-emerald-600' : 
            leave.status === 'rejected' ? 'text-rose-600' : 'text-amber-600'
          }>
            {leave.status === 'approved' ? 'Auto-approved' : 
             leave.status === 'rejected' ? 'Rejected' : 'Awaiting approval'}
          </span>
        </div>
      </div>
    </motion.div>
  )
}
