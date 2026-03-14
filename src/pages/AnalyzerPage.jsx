import { motion } from 'framer-motion'
import MOCK_DATA from '../MOCK_DATA.json'
import { Users, Building2, CalendarCheck, TrendingUp, PieChart, BarChart3, AlertTriangle, Target } from 'lucide-react'
import { StatCard, StatusChip, RiskBadge, AnimatedCounter, WorkloadRow, WorkloadLegend } from '../components'

export function AnalyzerPage({ leaves = [] }) {
  // Use mock data if no leaves prop provided
  const data = leaves.length > 0 ? leaves : MOCK_DATA

  // Calculate team distribution
  const teams = [...new Set(data.map(l => l.team).filter(Boolean))]
  const teamCapacities = {
    'Engineering': 20,
    'QA': 10,
    'Design': 8,
    'Product': 6
  }

  const teamStats = teams.map(team => {
    const teamLeaves = data.filter(l => l.team === team)
    const teamPending = teamLeaves.filter(l => l.status === 'pending').length
    const teamApproved = teamLeaves.filter(l => l.status === 'approved').length
    const capacity = teamCapacities[team] || 10
    
    return {
      team,
      pending: teamPending,
      approved: teamApproved,
      capacity
    }
  }).sort((a, b) => {
    const utilA = ((a.pending + a.approved) / a.capacity) * 100
    const utilB = ((b.pending + b.approved) / b.capacity) * 100
    return utilB - utilA
  })

  // Leave type distribution
  const typeDistribution = {
    casual: data.filter(l => l.type === 'casual').length,
    sick: data.filter(l => l.type === 'sick').length,
    vacation: data.filter(l => l.type === 'vacation').length
  }

  const totalLeaveDays = data.reduce((acc, leave) => {
    const days = Math.ceil((new Date(leave.to) - new Date(leave.from)) / (1000 * 60 * 60 * 24)) + 1
    return acc + days
  }, 0)

  // Calculate risk levels
  const highRiskTeams = teamStats.filter(t => {
    const util = ((t.pending + t.approved) / t.capacity) * 100
    return util >= 60
  })

  const mediumRiskTeams = teamStats.filter(t => {
    const util = ((t.pending + t.approved) / t.capacity) * 100
    return util >= 40 && util < 60
  })

  const stats = [
    { title: 'Total Employees', value: 44, color: 'indigo', icon: Users },
    { title: 'Active Teams', value: teams.length, color: 'emerald', icon: Building2 },
    { title: 'Total Leave Days', value: totalLeaveDays, color: 'amber', icon: CalendarCheck },
    { title: 'Avg. per Team', value: (totalLeaveDays / teams.length).toFixed(1), color: 'rose', icon: TrendingUp }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Workload Analyzer</h1>
        <p className="text-gray-500 mt-1">Analyze team availability and workload distribution</p>
      </div>

      {/* Risk Summary */}
      {(highRiskTeams.length > 0 || mediumRiskTeams.length > 0) && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl shadow-lg shadow-gray-100/50 border border-gray-100 p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-orange-600 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Risk Analysis Summary</h2>
              <p className="text-sm text-gray-500">Teams requiring attention</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-rose-50 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <RiskBadge level="high" showLabel={false} />
                <span className="font-semibold text-rose-900">High Risk</span>
              </div>
              <p className="text-2xl font-bold text-rose-700">{highRiskTeams.length}</p>
              <p className="text-xs text-rose-600">teams ≥60% utilization</p>
            </div>
            <div className="p-4 bg-amber-50 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <RiskBadge level="medium" showLabel={false} />
                <span className="font-semibold text-amber-900">Medium Risk</span>
              </div>
              <p className="text-2xl font-bold text-amber-700">{mediumRiskTeams.length}</p>
              <p className="text-xs text-amber-600">teams 40-59% utilization</p>
            </div>
            <div className="p-4 bg-emerald-50 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <RiskBadge level="low" showLabel={false} />
                <span className="font-semibold text-emerald-900">Low Risk</span>
              </div>
              <p className="text-2xl font-bold text-emerald-700">{teams.length - highRiskTeams.length - mediumRiskTeams.length}</p>
              <p className="text-xs text-emerald-600">teams &lt;40% utilization</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} delay={index * 0.1} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Team Distribution with Risk */}
        <div className="bg-white rounded-2xl shadow-lg shadow-gray-100/50 border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Leave by Team</h2>
          </div>

          <div className="space-y-4">
            {teamStats.map((team, index) => (
              <WorkloadRow key={team.team} {...team} index={index} />
            ))}
          </div>
        </div>

        {/* Leave Type Distribution */}
        <div className="bg-white rounded-2xl shadow-lg shadow-gray-100/50 border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
              <PieChart className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Leave Types</h2>
          </div>

          <div className="space-y-4">
            {Object.entries(typeDistribution).map(([type, count], index) => (
              <motion.div
                key={type}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <StatusChip status={type} size="sm" />
                  </div>
                  <span className="font-semibold text-gray-900">{count}</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(count / data.length) * 100 || 0}%` }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                    className={`h-full rounded-full ${
                      type === 'casual' ? 'bg-blue-500' : 
                      type === 'sick' ? 'bg-purple-500' : 'bg-teal-500'
                    }`}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Summary */}
          <div className="mt-6 pt-6 border-t border-gray-100">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-gray-900">{typeDistribution.casual}</p>
                <p className="text-sm text-gray-500">Casual</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{typeDistribution.sick}</p>
                <p className="text-sm text-gray-500">Sick</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{typeDistribution.vacation}</p>
                <p className="text-sm text-gray-500">Vacation</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Workload Legend */}
      <div className="bg-gray-50 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Target className="w-5 h-5 text-gray-600" />
          <h3 className="font-semibold text-gray-900">Understanding Risk Levels</h3>
        </div>
        <WorkloadLegend />
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl">
            <h4 className="font-medium text-rose-900 mb-2">⚠️ High Risk</h4>
            <p className="text-sm text-rose-700">
              Teams at ≥60% capacity with pending+approved leaves. 
              Approvals may significantly impact sprint delivery. 
              Consider timing approvals carefully.
            </p>
          </div>
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
            <h4 className="font-medium text-amber-900 mb-2">⚡ Medium Risk</h4>
            <p className="text-sm text-amber-700">
              Teams at 40-59% capacity. 
              Monitor closely and review project deadlines before approving additional leaves.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
