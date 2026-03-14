import { motion } from 'framer-motion'
import { AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react'

export function RiskBadge({ level = 'low', showLabel = true }) {
  const config = {
    high: {
      bg: 'bg-rose-50',
      border: 'border-rose-200',
      text: 'text-rose-700',
      icon: AlertTriangle,
      dot: 'bg-rose-500',
      label: 'High Risk'
    },
    medium: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      text: 'text-amber-700',
      icon: AlertCircle,
      dot: 'bg-amber-500',
      label: 'Medium Risk'
    },
    low: {
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      text: 'text-emerald-700',
      icon: CheckCircle,
      dot: 'bg-emerald-500',
      label: 'Low Risk'
    }
  }

  const { bg, border, text, icon: Icon, dot, label } = config[level] || config.low

  return (
    <motion.span
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`
        inline-flex items-center gap-1.5 rounded-full font-medium border
        ${bg} ${border} ${text}
        px-3 py-1 text-xs
      `}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {showLabel && <span>{label}</span>}
      <Icon className="w-3.5 h-3.5" />
    </motion.span>
  )
}

export function AnimatedCounter({ value, suffix = '' }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="tabular-nums"
    >
      {value}{suffix}
    </motion.span>
  )
}
