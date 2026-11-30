import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Clock, ShieldCheck, BarChart3, Settings as SettingsIcon } from 'lucide-react'

interface AdminPlaceholderProps {
  title: string
  subtitle: string
  type: 'verification' | 'reports' | 'settings'
}

export default function AdminPlaceholder({ title, subtitle, type }: AdminPlaceholderProps) {
  const iconMap = {
    verification: ShieldCheck,
    reports: BarChart3,
    settings: SettingsIcon,
  }

  const Icon = iconMap[type] || Clock

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-8 border border-pine-900/10 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-pine-900/5 text-pine-800">
              <span className="w-1.5 h-1.5 rounded-full bg-forest-600 animate-pulse" />
              Operational Roadmap
            </span>
          </div>
          <h1 className="font-stencil text-2xl md:text-3xl text-pine-900 tracking-tight">{title}</h1>
          <p className="font-sans text-sm text-pine-900/70 mt-1 max-w-xl">{subtitle}</p>
        </div>

        <Link
          to="/admin"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-pine-900/15 text-xs font-semibold text-pine-900 hover:bg-ivory-100 transition-colors self-start md:self-auto"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Overview
        </Link>
      </div>

      {/* Main Focus Card */}
      <div className="bg-white rounded-2xl border border-pine-900/10 p-12 text-center max-w-2xl mx-auto shadow-sm">
        <div className="w-16 h-16 rounded-2xl bg-forest-600/10 text-forest-600 flex items-center justify-center mx-auto mb-6">
          <Icon className="w-8 h-8 stroke-[1.75]" />
        </div>
        <h2 className="font-stencil text-xl text-pine-900 mb-2">{title} Workspace</h2>
        <p className="font-sans text-sm text-pine-900/70 leading-relaxed mb-8">
          This operational module is scheduled for phase 2. It will integrate directly with MRU campus verification registries, field audit records, and automated status pipelines.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left pt-6 border-t border-pine-900/10">
          <div className="p-3.5 rounded-xl bg-ivory-100/70 border border-pine-900/5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-pine-900/60 mb-1">Status</p>
            <p className="text-xs font-medium text-pine-900 font-sans">Specifications Defined</p>
          </div>
          <div className="p-3.5 rounded-xl bg-ivory-100/70 border border-pine-900/5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-pine-900/60 mb-1">Target</p>
            <p className="text-xs font-medium text-pine-900 font-sans">Campus Ops v1.2</p>
          </div>
          <div className="p-3.5 rounded-xl bg-ivory-100/70 border border-pine-900/5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-pine-900/60 mb-1">Integration</p>
            <p className="text-xs font-medium text-pine-900 font-sans">Local State Connected</p>
          </div>
        </div>
      </div>
    </div>
  )
}

