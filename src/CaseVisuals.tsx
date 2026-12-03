import { useState } from 'react'

export type EmbedId =
  | 'sigic-architecture'
  | 'sigic-components'
  | 'reconhece-cycle'
  | 'reconhece-components'
  | 'conecta-iconography'
  | 'conecta-motion'

/* -------------------------------------------------------------------------- */
/*  SIGIC — 1. System Architecture & End-to-End Flow                          */
/* -------------------------------------------------------------------------- */

const sigicStages = [
  {
    id: 'sgo',
    num: '01',
    code: 'SGO',
    title: 'Occurrences & Dispatch',
    accent: '#EDC200',
    badgeBg: 'bg-[#FEF3C7] text-[#92400E]',
    role: 'Dispatch & Field Teams',
    devices: 'Desktop · Mobile',
    handoff: 'Displaced families routed to nearest open shelter',
    steps: [
      { label: 'Log emergency', detail: 'Address, severity & rescue need' },
      { label: 'Duplicate check', detail: 'Flags existing calls on same street' },
      { label: 'Agency routing', detail: 'Fire, transit & utility support' },
      { label: 'Status kanban', detail: 'Open, in progress & resolved' },
    ],
  },
  {
    id: 'sga',
    num: '02',
    code: 'SGA',
    title: 'Shelter Intake & Occupancy',
    accent: '#52DA96',
    badgeBg: 'bg-[#DCFCE7] text-[#166534]',
    role: 'Shelter Coordinators',
    devices: 'Tablet · Phone (Offline)',
    handoff: 'Affected properties trigger technical inspection demand',
    steps: [
      { label: 'Family check-in', detail: 'Single intake at the shelter door' },
      { label: 'Members & pets', detail: 'Dependents & untutored animals' },
      { label: 'Live occupancy', detail: 'Bed capacity & overload alerts' },
      { label: 'Signed checkout', detail: 'Digital term on family exit' },
    ],
  },
  {
    id: 'sgd',
    num: '03',
    code: 'SGD',
    title: 'Inspections & Technical Reports',
    accent: '#217AFF',
    badgeBg: 'bg-[#DBEAFE] text-[#1E40AF]',
    role: 'Civil Defense Engineers',
    devices: 'Desktop · PDF / QR',
    handoff: 'Live operational telemetry aggregated into command overview',
    steps: [
      { label: 'Demand queue', detail: 'Priority, deadline & assignee' },
      { label: 'Field schedule', detail: 'Inspection calendar & history' },
      { label: 'Modular report', detail: 'Configurable sections & photos' },
      { label: 'Verified PDF', detail: 'Watermark, signature & QR code' },
    ],
  },
  {
    id: 'core',
    num: '04',
    code: 'CORE',
    title: 'Monitoring & Follow-up',
    accent: '#21416A',
    badgeBg: 'bg-[#21416A] text-white',
    role: 'Command Center',
    devices: 'Desktop Dashboard',
    handoff: '',
    steps: [
      { label: 'Operational alerts', detail: 'Critical overload & stalled cases' },
      { label: 'Incident map', detail: 'Affected streets & open shelters' },
      { label: 'Live KPIs', detail: 'Rescues, beds & pending reports' },
      { label: 'Audit history', detail: 'End-to-end case traceability' },
    ],
  },
] as const

export function SigicArchitecture() {
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <div className="rounded-2xl bg-[radial-gradient(ellipse_90%_60%_at_50%_0%,#1E4C7F_0%,#183E69_38%,#132E52_72%,#0D2241_100%)] p-4 sm:p-6 md:p-8 text-[#0F2342]">
      <div className="rounded-2xl bg-white shadow-[0_24px_60px_rgba(5,14,30,0.42)] ring-1 ring-white/15 p-5 sm:p-7 md:p-9 flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#E5EAF2]">
          <div>
            <span className="inline-block font-mono text-[11px] font-medium uppercase tracking-wider text-[#217AFF] bg-[#EFF5FF] px-3 py-1 rounded-full mb-3">
              System Architecture &amp; End-to-End Flow
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-[#0F2342]">
              From emergency call to final report
            </h3>
            <p className="mt-1.5 text-sm sm:text-base text-[#526480] max-w-2xl">
              One shared platform connecting dispatch, field shelters, and technical inspections—eliminating duplicate family records across disaster response teams.
            </p>
          </div>
          <div className="self-start shrink-0 rounded-xl bg-[#0F2747] px-4 py-2.5">
            <img
              src="/projects/sigic/logos/sigic-logo.svg"
              alt="SIGIC"
              className="h-6 sm:h-7 w-auto block"
            />
          </div>
        </div>

        {/* Interactive filter bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelected(null)}
              className={`px-3 py-1.5 rounded-full font-medium transition-colors cursor-pointer ${
                selected === null
                  ? 'bg-[#0F2747] text-white'
                  : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
              }`}
            >
              All stages
            </button>
            {sigicStages.map(st => (
              <button
                key={st.id}
                type="button"
                onClick={() => setSelected(selected === st.id ? null : st.id)}
                className={`px-3 py-1.5 rounded-full font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                  selected === st.id
                    ? 'bg-[#0F2747] text-white'
                    : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
                }`}
              >
                <span className="size-2 rounded-full" style={{ backgroundColor: st.accent }} />
                {st.code}
              </button>
            ))}
          </div>
          <span className="font-mono text-[11px] uppercase text-[#64748B]">
            Click a module to focus
          </span>
        </div>

        {/* 4-Stage Pipeline */}
        <div className="flex flex-col">
          {sigicStages.map((st, idx) => {
            const dimmed = selected !== null && selected !== st.id
            return (
              <div key={st.id}>
                <div
                  onClick={() => setSelected(selected === st.id ? null : st.id)}
                  className={`rounded-2xl border border-[#E2E8F2] p-4 sm:p-5 transition-all cursor-pointer ${
                    st.id === 'core'
                      ? 'bg-gradient-to-br from-[#F4F7FC] to-[#EDF3FA]'
                      : 'bg-[#F8FAFD] hover:border-[#CBD5E1]'
                  } ${dimmed ? 'opacity-40' : 'opacity-100'}`}
                  style={{ borderLeftWidth: '5px', borderLeftColor: st.accent }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#64748B]">{st.num}</span>
                      <span className={`text-xs font-bold tracking-wide px-2.5 py-0.5 rounded-md ${st.badgeBg}`}>
                        {st.code}
                      </span>
                      <h4 className="text-base sm:text-lg font-bold text-[#0F2342]">{st.title}</h4>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] bg-white border border-[#DCE3EE] px-2.5 py-1 rounded-full">
                        <span className="size-2 rounded-full" style={{ backgroundColor: st.accent }} />
                        {st.role}
                      </span>
                      <span className="text-xs font-medium text-[#475569] bg-white border border-[#DCE3EE] px-2.5 py-1 rounded-full">
                        {st.devices}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {st.steps.map((step, sIdx) => (
                      <div
                        key={step.label}
                        className="relative bg-white border border-[#DCE3EE] rounded-xl p-3 flex flex-col gap-0.5"
                      >
                        <strong className="text-[13px] font-bold text-[#0F2342]">{step.label}</strong>
                        <span className="text-xs text-[#64748B] leading-snug">{step.detail}</span>
                        {sIdx < st.steps.length - 1 && (
                          <span className="hidden lg:flex items-center justify-center absolute -right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] text-xs font-bold z-10 w-3">
                            →
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {idx < sigicStages.length - 1 && (
                  <div className={`flex items-center gap-3 py-2 pl-6 transition-opacity ${dimmed ? 'opacity-35' : 'opacity-100'}`}>
                    <span className="text-[#94A3B8] font-bold text-sm leading-none">↓</span>
                    <span className="text-[11.5px] font-medium text-[#475569] bg-[#F1F5F9] border border-[#E2E8F0] px-3 py-0.5 rounded-full">
                      {st.handoff}
                    </span>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Shared Platform Layer */}
        <div className="rounded-2xl bg-[#0F2747] p-4 sm:p-5 text-white">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#93C5FD]">
              Shared Platform Layer
            </span>
            <span className="text-xs text-[#CBD5E1]">Consistent across SGO, SGA, and SGD</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {[
              ['Unified Navigation', 'Shared sidebar, Ctrl+K search & module switcher'],
              ['Disaster Context', 'Switch active city & event from any screen'],
              ['Single Registry', 'People & families registered once, reused everywhere'],
              ['Role Access', 'Scoped views for dispatch, shelters & admins'],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-xl bg-white/[0.07] border border-white/[0.12] p-3">
                <strong className="block text-[13px] font-semibold text-white mb-0.5">{title}</strong>
                <span className="block text-xs text-[#B8CCE4] leading-snug">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  SIGIC — 2. Design System & Shared Components                              */
/* -------------------------------------------------------------------------- */

const sigicNavModules = [
  { id: 'sgo', label: 'SGO · Occurrences', color: '#EDC200', kpi: '37', pill: '19 NA · 18 EA', sub: 'Unassigned + in progress' },
  { id: 'sga', label: 'SGA · Shelters', color: '#52DA96', kpi: '112 / 100', pill: '112% capacity', sub: 'Central shelter above capacity' },
  { id: 'sgd', label: 'SGD · Documents', color: '#217AFF', kpi: '11', pill: 'Awaiting review', sub: 'Technical inspection reports' },
  { id: 'core', label: 'Civil Defense Core', color: '#21416A', kpi: '3', pill: 'Modules synced', sub: 'Active disaster command' },
] as const

export function SigicComponents() {
  const [activeNav, setActiveNav] = useState<string>('sgo')
  const current = sigicNavModules.find(m => m.id === activeNav) ?? sigicNavModules[0]

  return (
    <div className="rounded-2xl bg-[radial-gradient(ellipse_90%_60%_at_50%_0%,#1E4C7F_0%,#183E69_38%,#132E52_72%,#0D2241_100%)] p-4 sm:p-6 md:p-8 text-[#0F2342]">
      <div className="rounded-2xl bg-white shadow-[0_24px_60px_rgba(5,14,30,0.42)] ring-1 ring-white/15 p-5 sm:p-7 md:p-9 flex flex-col gap-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#E5EAF2]">
          <div>
            <span className="inline-block font-mono text-[11px] font-medium uppercase tracking-wider text-[#217AFF] bg-[#EFF5FF] px-3 py-1 rounded-full mb-3">
              Design System · Shared Components
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-[#0F2342]">
              One visual language across three modules
            </h3>
            <p className="mt-1.5 text-sm sm:text-base text-[#526480] max-w-2xl">
              Module color tokens, unified navigation shell, status badges, metric cards, and operational alerts built once and reused across SGO, SGA, and SGD.
            </p>
          </div>
          <div className="self-start shrink-0 rounded-xl bg-[#0F2747] px-4 py-2.5">
            <img
              src="/projects/sigic/logos/sigic-logo.svg"
              alt="SIGIC"
              className="h-6 sm:h-7 w-auto block"
            />
          </div>
        </div>

        {/* Module & Surface Tokens */}
        <div className="rounded-2xl bg-[#F8FAFD] border border-[#E2E8F2] p-4 sm:p-5">
          <div className="flex flex-wrap justify-between items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#64748B] mb-3">
            <span>Module &amp; Surface Tokens</span>
            <span>Typography: Gotham / Inter · Canvas #F4F7FB</span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { code: 'CORE', role: 'Primary', name: 'SIGIC Navy', hex: '#21416A · #0F2747', bg: '#21416A', darkText: false },
              { code: 'SGO', role: 'Occurrences', name: 'Alert Amber', hex: '#EDC200 · #E04F33', bg: '#EDC200', darkText: true },
              { code: 'SGA', role: 'Shelters', name: 'Shelter Emerald', hex: '#52DA96 · #166534', bg: '#52DA96', darkText: true },
              { code: 'SGD', role: 'Documents', name: 'Document Blue', hex: '#217AFF · #1C3AA9', bg: '#217AFF', darkText: false },
            ].map(tok => (
              <div key={tok.code} className="rounded-xl bg-white border border-[#E2E8F2] overflow-hidden">
                <div
                  className={`h-14 px-3 py-2 flex items-end justify-between text-xs font-bold ${tok.darkText ? 'text-[#0F2342]' : 'text-white'}`}
                  style={{ backgroundColor: tok.bg }}
                >
                  <span>{tok.code}</span>
                  <span className="opacity-90 font-semibold">{tok.role}</span>
                </div>
                <div className="p-3">
                  <strong className="block text-[13px] text-[#0F2342]">{tok.name}</strong>
                  <code className="text-[11px] text-[#64748B] font-mono">{tok.hex}</code>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Sidebar + Badges & KPI */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Interactive Unified Navigation Shell */}
          <div className="lg:col-span-5 rounded-2xl bg-[#F8FAFD] border border-[#E2E8F2] p-4 sm:p-5 flex flex-col">
            <div className="flex justify-between items-center font-mono text-[11px] uppercase tracking-wider text-[#64748B] mb-3">
              <span>Unified Navigation</span>
              <span>Interactive</span>
            </div>
            <div className="rounded-xl bg-white border border-[#DCE3EE] p-4 flex-1 flex flex-col justify-between gap-3">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between rounded-lg bg-[#F8FAFD] border border-[#DCE3EE] px-3 py-2 text-xs text-[#64748B]">
                  <span>Search records...</span>
                  <kbd className="font-mono text-[10px] font-semibold bg-white border border-[#CBD5E1] rounded px-1.5 py-0.5 text-[#475569]">
                    Ctrl+K
                  </kbd>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8] mt-1">
                  Modules
                </span>
                {sigicNavModules.map(m => {
                  const isActive = m.id === activeNav
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveNav(m.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer text-left ${
                        isActive
                          ? 'bg-[#EFF5FF] text-[#1C3AA9] border border-[#BFDBFE]'
                          : 'text-[#334155] hover:bg-[#F8FAFD] border border-transparent'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="size-2.5 rounded-sm shrink-0" style={{ backgroundColor: m.color }} />
                        {m.label}
                      </span>
                      <span className={isActive ? 'text-[#1C3AA9]' : 'text-[#94A3B8]'}>›</span>
                    </button>
                  )
                })}
              </div>
              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#E5EAF2]">
                <div className="rounded-lg bg-[#F8FAFD] border border-[#DCE3EE] py-1.5 px-2 text-center text-xs font-semibold text-[#334155]">
                  Itajaí / SC
                </div>
                <div className="rounded-lg bg-[#F8FAFD] border border-[#DCE3EE] py-1.5 px-2 text-center text-xs font-semibold text-[#334155]">
                  Flood Event
                </div>
              </div>
            </div>
          </div>

          {/* Right: Semantic Badges + Live KPI Preview + Operational Alerts */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Badges */}
            <div className="rounded-2xl bg-[#F8FAFD] border border-[#E2E8F2] p-4 sm:p-5">
              <div className="flex justify-between items-center font-mono text-[11px] uppercase tracking-wider text-[#64748B] mb-3">
                <span>Badges, Priority &amp; States</span>
                <span>Semantic Scale</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-white border border-[#DCE3EE] p-3.5">
                  <div className="text-[11px] font-bold text-[#64748B] mb-2">Severity &amp; Alerts</div>
                  <div className="flex flex-wrap gap-1.5 text-xs font-bold">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FEE2E2] text-[#B91C1C] border border-[#FECACA]">
                      <span className="size-1.5 rounded-full bg-[#DC2626]" />Critical
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]">
                      <span className="size-1.5 rounded-full bg-[#D97706]" />Warning
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#DBEAFE] text-[#1E40AF] border border-[#BFDBFE]">
                      <span className="size-1.5 rounded-full bg-[#2563EB]" />Info
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0]">
                      <span className="size-1.5 rounded-full bg-[#16A34A]" />Resolved
                    </span>
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-[#DCE3EE] p-3.5">
                  <div className="text-[11px] font-bold text-[#64748B] mb-2">Operational &amp; Field</div>
                  <div className="flex flex-wrap gap-1.5 text-xs font-bold">
                    <span className="px-2.5 py-1 rounded-full bg-[#FEE2E2] text-[#B91C1C] border border-[#FECACA]">19 NA · 18 EA</span>
                    <span className="px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0]">+6 today</span>
                    <span className="px-2.5 py-1 rounded-full bg-[#DBEAFE] text-[#1E40AF] border border-[#BFDBFE]">Offline Queue</span>
                    <span className="px-2.5 py-1 rounded-full bg-[#F1F5F9] text-[#334155] border border-[#E2E8F0]">QR Verified</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Live KPI + Operational Alert */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#F8FAFD] border border-[#E2E8F2] p-4 flex flex-col justify-between gap-2">
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#64748B]">
                  Active Module KPI
                </span>
                <div className="rounded-xl bg-white border border-[#DCE3EE] p-3.5">
                  <div className="text-xs font-semibold text-[#475569] mb-1">{current.label}</div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-2xl font-extrabold tracking-tight text-[#0F2342]">{current.kpi}</span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FEE2E2] text-[#B91C1C]">
                      {current.pill}
                    </span>
                  </div>
                  <div className="text-[11.5px] text-[#64748B]">{current.sub}</div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#FFFDF5] border border-[#FCD34D] p-4 flex flex-col justify-between gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10.5px] font-extrabold uppercase tracking-wide px-2 py-0.5 rounded bg-[#FEF3C7] text-[#92400E]">
                    SGO · Duplicate Check
                  </span>
                  <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]">
                    2 matches
                  </span>
                </div>
                <div>
                  <strong className="block text-[13px] font-bold text-[#0F2342]">
                    Possible duplicate at this address
                  </strong>
                  <p className="text-xs text-[#475569] mt-0.5 leading-snug">
                    Matching street logged 14 min ago. Compare before saving a new ticket.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Itajaí Reconhece — 3. Annual Cycle Service Blueprint (2 Swimlanes × 7)    */
/* -------------------------------------------------------------------------- */

const cycleBlueprint = [
  {
    num: 1,
    stage: 'Applications',
    dates: 'Aug 10 – Aug 20',
    loop: false,
    orgTitle: 'Guided registration & uploads',
    orgDesc: 'Sign up with CNPJ, pick profile (Company or OSC), accept rules, and attach required documents.',
    comTitle: 'Cycle setup & publishing',
    comDesc: 'Configure dates, edit rules & notices via Tiptap, and order document checklists via drag-and-drop.',
  },
  {
    num: 2,
    stage: 'Eligibility',
    dates: 'Aug 21 – Aug 30',
    loop: true,
    loopOrg: '↺ Fix Loop',
    loopCom: '↺ Re-check',
    orgTitle: 'Track status & fix issues',
    orgDesc: 'See approved files vs. flagged divergences with reviewer comments; re-upload corrected documents.',
    comTitle: 'Document review queue',
    comDesc: 'Expand each applicant’s checklist, approve valid files, or flag divergences and re-verify uploads.',
  },
  {
    num: 3,
    stage: 'Evidence',
    dates: 'Sep 01 – Sep 30',
    loop: false,
    orgTitle: 'Submit impact practices',
    orgDesc: 'Eligible organizations document social, economic, and environmental initiatives mapped to UN SDGs.',
    comTitle: 'Submission monitoring',
    comDesc: 'Track completion rates across eligible organizations and assign evaluators to review queues.',
  },
  {
    num: 4,
    stage: 'Evaluation',
    dates: 'Sep 30 – Oct 30',
    loop: false,
    orgTitle: 'Read-only review state',
    orgDesc: 'Timeline locks edits while the committee scores submitted evidence; organization tracks active stage.',
    comTitle: 'Criteria-based scoring',
    comDesc: 'Evaluators score assigned organizations per category with structured rubrics and internal notes.',
  },
  {
    num: 5,
    stage: 'Appeals',
    dates: 'Oct 30 – Nov 06',
    loop: true,
    loopOrg: '↺ Appeal Loop',
    loopCom: '↺ Re-score',
    orgTitle: 'Score preview & appeal',
    orgDesc: 'Inspect preliminary score breakdown and submit a formal appeal with justification within the window.',
    comTitle: 'Appeal deliberation',
    comDesc: 'Review contested criteria, adjust scores when justified, and record the official committee decision.',
  },
  {
    num: 6,
    stage: 'Results',
    dates: 'Nov 12',
    loop: false,
    orgTitle: 'Official recognition view',
    orgDesc: 'View final score, status, and the exact UN Sustainable Development Goals recognized for the cycle.',
    comTitle: 'Publish & lock cycle',
    comDesc: 'Release official results to all applicants and transition the cycle timeline to the ceremony stage.',
  },
  {
    num: 7,
    stage: 'Awards',
    dates: 'Nov 26',
    loop: false,
    final: true,
    orgTitle: 'Public directory & seal',
    orgDesc: 'Recognized organizations appear in the public awards showcase searchable by year and category.',
    comTitle: 'Awarded registry management',
    comDesc: 'Manage the public list of recognized organizations and archive the completed annual cycle.',
  },
] as const

export function ReconheceCycleFlow() {
  const [onlyLoops, setOnlyLoops] = useState(false)

  return (
    <div className="rounded-2xl bg-gradient-to-b from-[#2340C2] via-[#163096] to-[#0A1E55] p-4 sm:p-6 md:p-8 text-[#0C2461]">
      <div className="rounded-2xl bg-white shadow-[0_24px_60px_rgba(7,16,48,0.42)] ring-1 ring-white/15 p-5 sm:p-7 md:p-9 flex flex-col gap-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#E7EAF2]">
          <div>
            <span className="inline-block font-mono text-[11px] font-medium uppercase tracking-wider text-[#102BB8] bg-[#EDF2FD] px-3 py-1 rounded-full mb-3">
              Service Blueprint · 7-Stage Annual Cycle
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-[#0C2461]">
              Two panels synchronized on one timeline
            </h3>
            <p className="mt-1.5 text-sm sm:text-base text-[#526480] max-w-2xl">
              How participating organizations and the evaluation committee move through each annual stage—including exception loops for document fixes and appeals.
            </p>
          </div>
          <div className="flex items-center gap-1.5 self-start shrink-0">
            <button
              type="button"
              onClick={() => setOnlyLoops(false)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                !onlyLoops ? 'bg-[#0C2461] text-white' : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
              }`}
            >
              All 7 stages
            </button>
            <button
              type="button"
              onClick={() => setOnlyLoops(true)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                onlyLoops ? 'bg-[#D97706] text-white' : 'bg-[#FEF3C7] text-[#92400E] hover:bg-[#FDE68A]'
              }`}
            >
              ↺ Exception loops
            </button>
          </div>
        </div>

        {/* Column headers (desktop) */}
        <div className="hidden md:grid md:grid-cols-[175px_1fr_1fr] gap-3">
          <div className="font-mono text-[11px] uppercase tracking-wider px-3.5 py-2 rounded-lg bg-[#F1F5F9] text-[#475569]">
            Cycle Stage
          </div>
          <div className="font-mono text-[11px] uppercase tracking-wider px-3.5 py-2 rounded-lg bg-[#EDF2FD] text-[#102BB8] flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#102BB8]" />
            Organization Panel (Companies &amp; OSCs)
          </div>
          <div className="font-mono text-[11px] uppercase tracking-wider px-3.5 py-2 rounded-lg bg-[#0C2461] text-white flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#60A5FA]" />
            Committee Panel (Reviewers &amp; Admins)
          </div>
        </div>

        {/* 7 Swimlane Rows */}
        <div className="flex flex-col gap-2.5">
          {cycleBlueprint.map(r => {
            const dimmed = onlyLoops && !r.loop
            return (
              <div
                key={r.num}
                className={`grid grid-cols-1 md:grid-cols-[175px_1fr_1fr] gap-2.5 md:gap-3 transition-opacity ${
                  dimmed ? 'opacity-30' : 'opacity-100'
                }`}
              >
                {/* Stage */}
                <div
                  className={`rounded-xl border p-3 flex md:flex-col justify-between md:justify-center gap-1 ${
                    r.loop ? 'bg-[#FFFDF5] border-[#FCD34D]' : 'bg-[#F7F9FC] border-[#E7EAF2]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`size-5 rounded-full text-[11px] font-bold text-white inline-flex items-center justify-center shrink-0 ${
                        r.loop ? 'bg-[#D97706]' : 'final' in r && r.final ? 'bg-[#1F8A5B]' : 'bg-[#102BB8]'
                      }`}
                    >
                      {r.num}
                    </span>
                    <strong className="text-sm font-bold text-[#0C2461]">{r.stage}</strong>
                  </div>
                  <span className="text-xs text-[#64748B] md:pl-7">{r.dates}</span>
                </div>

                {/* Org lane */}
                <div
                  className={`rounded-xl border p-3.5 flex flex-col justify-center gap-1 ${
                    r.loop
                      ? 'bg-[#FFFDF7] border-[#FDE68A] border-l-4 border-l-[#D97706]'
                      : 'bg-white border-[#E2E8F2] border-l-4 border-l-[#102BB8]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <strong className="text-[13px] font-bold text-[#0C2461]">
                      <span className="md:hidden font-mono text-[10px] uppercase text-[#102BB8] mr-1.5">Org ·</span>
                      {r.orgTitle}
                    </strong>
                    {r.loop && (
                      <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400E]">
                        {r.loopOrg}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#526480] leading-relaxed">{r.orgDesc}</p>
                </div>

                {/* Committee lane */}
                <div
                  className={`rounded-xl border p-3.5 flex flex-col justify-center gap-1 ${
                    r.loop
                      ? 'bg-[#FFFDF7] border-[#FDE68A] border-l-4 border-l-[#D97706]'
                      : 'bg-[#FAFBFD] border-[#E2E8F2] border-l-4 border-l-[#0C2461]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <strong className="text-[13px] font-bold text-[#0C2461]">
                      <span className="md:hidden font-mono text-[10px] uppercase text-[#0C2461] mr-1.5">Committee ·</span>
                      {r.comTitle}
                    </strong>
                    {r.loop && (
                      <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400E]">
                        {r.loopCom}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#526480] leading-relaxed">{r.comDesc}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Footer legend */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E7EAF2] text-xs text-[#475569]">
          <div className="flex flex-wrap items-center gap-4 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm bg-[#102BB8]" />Standard progression
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm bg-[#D97706]" />Deviation / revision loop
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm bg-[#1F8A5B]" />Cycle completion
            </span>
          </div>
          <span className="font-semibold text-[#0C2461]">Single shared deadline lock across both panels</span>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Itajaí Reconhece — 4. Real Figma Cycle Card (261:4504) + UI Primitives    */
/* -------------------------------------------------------------------------- */

const realCycleStages = [
  { name: 'Inscrições', date: '10/08—20/08' },
  { name: 'Habilitação', date: '21/08—30/08' },
  { name: 'Evidências', date: '01/09—30/09' },
  { name: 'Avaliação', date: '30/09—30/10' },
  { name: 'Recursos', date: '30/10—06/11' },
  { name: 'Resultado', date: '12/11' },
  { name: 'Premiação', date: '26/11' },
] as const

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3 7.2L5.7 9.9L11.2 4.4" stroke="white" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ClockIcon({ color = 'white', size = 14 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6" stroke={color} strokeWidth="1.6" />
      <path d="M8 4.8V8L10.2 9.4" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="opacity-45">
      <rect x="3.2" y="6.3" width="7.6" height="5.4" rx="1.4" stroke="#0C2461" strokeWidth="1.4" />
      <path d="M4.8 6.3V4.7C4.8 3.5 5.8 2.5 7 2.5C8.2 2.5 9.2 3.5 9.2 4.7V6.3" stroke="#0C2461" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export function ReconheceComponents() {
  // Default to index 3 ("Avaliação") to match Figma component 261:4504
  const [activeIdx, setActiveIdx] = useState(3)
  const [selectedDay, setSelectedDay] = useState(1)

  const activeStage = realCycleStages[activeIdx]

  return (
    <div className="rounded-2xl bg-gradient-to-b from-[#2340C2] via-[#163096] to-[#0A1E55] p-4 sm:p-6 md:p-8 text-[#0C2461]">
      <div className="rounded-2xl bg-white shadow-[0_24px_60px_rgba(7,16,48,0.42)] ring-1 ring-white/15 p-5 sm:p-7 md:p-9 flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#E7EAF2]">
          <div>
            <span className="inline-block font-mono text-[11px] font-medium uppercase tracking-wider text-[#102BB8] bg-[#EDF2FD] px-3 py-1 rounded-full mb-3">
              Component System · React &amp; Theming
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-[#0C2461]">
              Shared UI primitives in light and dark mode
            </h3>
            <p className="mt-1.5 text-sm sm:text-base text-[#526480] max-w-2xl">
              Interactive Cycle Card replicated from the Figma component, paired with the schedule DatePicker, semantic badges, and light/dark theme parity.
            </p>
          </div>
          <span className="self-start shrink-0 font-mono text-[11px] uppercase tracking-wider px-3.5 py-2 rounded-xl bg-[#0C2461] text-[#93C5FD]">
            React · Tailwind
          </span>
        </div>

        {/* 1. Authentic Figma Cycle Card (node 261:4504) — Interactive */}
        <div>
          <div className="flex flex-wrap justify-between items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#64748B] mb-2.5">
            <span>Cycle Card Component · Click any stage to preview states</span>
            <span>Completed #1F8A5B · Active #102BB8 · Locked #E7EAF2</span>
          </div>

          <div
            className="relative overflow-hidden rounded-[18px] border border-[#102BB8]/[0.12] p-5 sm:p-[26px] shadow-[0_18px_42px_-34px_rgba(12,36,97,0.5)]"
            style={{ background: 'linear-gradient(90deg, #FBFCFF 0%, #EAEEF8 100%)' }}
          >
            {/* Decorative ring from Figma 266:5029 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-[142px] -right-[101px] size-[360px] rounded-full border-[50px] border-[#102BB8]/[0.05]"
            />

            {/* Top row */}
            <div className="relative flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
              <div className="flex flex-col items-start gap-1.5">
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#102BB8]/[0.08] text-[#102BB8] text-xs font-bold leading-4">
                  Itajaí Reconhece 2026
                </span>
                <h4 className="text-xl sm:text-2xl font-bold text-[#0C2461] leading-tight">
                  Ciclo atual
                </h4>
                <p className="text-sm text-[#0C2461]/[0.64] leading-snug">
                  Acompanhe as etapas e os prazos da sua participação no programa.
                </p>
              </div>

              {/* Deadline pill */}
              <div className="self-start shrink-0 inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-[11px] bg-[#FFAE00]/[0.08] border border-[#B26A00]/[0.18]">
                <ClockIcon color="#9A5C00" size={18} />
                <div className="flex flex-col leading-tight">
                  <span className="text-[12.5px] font-bold text-[#805000]">Etapa atual</span>
                  <span className="text-[11px] text-[#9A5C00]">{activeStage.name}</span>
                </div>
              </div>
            </div>

            {/* 7-Stage Timeline */}
            <div className="relative pt-1 overflow-x-auto">
              <div className="relative grid grid-cols-7 min-w-[600px]">
                {/* Connector line */}
                <div
                  aria-hidden="true"
                  className="absolute top-[15px] left-[7%] right-[7%] h-[2px] bg-[#0C2461]/10"
                />

                {realCycleStages.map((st, idx) => {
                  const isDone = idx < activeIdx
                  const isActive = idx === activeIdx
                  return (
                    <button
                      key={st.name}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className="relative z-10 flex flex-col items-center gap-2 group cursor-pointer focus:outline-none"
                    >
                      <span
                        className={`size-[30px] rounded-full flex items-center justify-center border-[4px] border-[#F9FAFF] transition-transform group-hover:scale-110 ${
                          isDone
                            ? 'bg-[#1F8A5B]'
                            : isActive
                              ? 'bg-[#102BB8] shadow-[0_0_0_4px_rgba(16,43,184,0.12)]'
                              : 'bg-[#E7EAF2]'
                        }`}
                      >
                        {isDone ? <CheckIcon /> : isActive ? <ClockIcon /> : <LockIcon />}
                      </span>
                      <span className="flex flex-col items-center gap-0.5 text-center">
                        <span className="text-[11.5px] font-semibold text-[#0C2461]">{st.name}</span>
                        <span className="text-[9.5px] text-[#0C2461]/[0.48]">{st.date}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 2. DatePicker + Semantic Badges */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Interactive DatePicker */}
          <div className="lg:col-span-5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF2] p-4 sm:p-5 flex flex-col">
            <div className="flex justify-between items-center font-mono text-[11px] uppercase tracking-wider text-[#64748B] mb-3">
              <span>DatePicker</span>
              <span>Cycle Schedule</span>
            </div>
            <div className="rounded-xl bg-white border border-[#DCE3EE] p-4 shadow-[0_12px_32px_-12px_rgba(12,36,97,0.16)] flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-[#0C2461] mb-2.5">
                  <span className="text-[#64748B]">‹</span>
                  <span>September 2026</span>
                  <span className="text-[#64748B]">›</span>
                </div>
                <div className="flex gap-2 mb-3">
                  <div className="flex-1 rounded-lg bg-[#F7F9FC] border border-[#DCE3EE] px-2.5 py-1.5 text-xs font-bold text-[#0C2461]">
                    {String(selectedDay).padStart(2, '0')}/09/2026
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedDay(1)}
                    className="rounded-lg bg-white border border-[#CBD5E1] px-2.5 py-1.5 text-xs font-bold text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
                  >
                    Today
                  </button>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-[11px]">
                  {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(d => (
                    <span key={d} className="font-bold text-[#64748B] pb-1 text-[10px]">{d}</span>
                  ))}
                  <span className="py-1 text-[#CBD5E1]">31</span>
                  {Array.from({ length: 30 }, (_, i) => i + 1).map(day => {
                    const isSel = day === selectedDay
                    const inRange = day > selectedDay && day <= Math.min(selectedDay + 5, 30)
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => setSelectedDay(day)}
                        className={`py-1 rounded-full font-semibold transition-colors cursor-pointer ${
                          isSel
                            ? 'bg-[#102BB8] text-white font-bold'
                            : inRange
                              ? 'bg-[#EDF2FD] text-[#102BB8]'
                              : 'text-[#1E293B] hover:bg-[#F1F5F9]'
                        }`}
                      >
                        {day}
                      </button>
                    )
                  })}
                </div>
              </div>
              <div className="mt-3 pt-2.5 border-t border-[#EEF2F7] flex justify-between items-center text-[11px] text-[#64748B]">
                <span>Evidence window</span>
                <strong className="text-[#102BB8]">30 days · Sep 01–30</strong>
              </div>
            </div>
          </div>

          {/* Semantic Badges */}
          <div className="lg:col-span-7 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF2] p-4 sm:p-5 flex flex-col justify-between gap-3">
            <div className="flex justify-between items-center font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
              <span>Stage, Status &amp; SDG Badges</span>
              <span>Semantic Pills</span>
            </div>
            <div className="rounded-xl bg-white border border-[#E2E8F2] p-3.5">
              <div className="text-[11px] font-bold text-[#64748B] mb-2">Document &amp; Review Status</div>
              <div className="flex flex-wrap gap-2 text-xs font-bold">
                <span className="px-3 py-1 rounded-full bg-[#EDF6F2] text-[#166534] border border-[#BBF7D0]">✓ Approved</span>
                <span className="px-3 py-1 rounded-full bg-[#FAEFEE] text-[#B91C1C] border border-[#FECACA]">! Divergence</span>
                <span className="px-3 py-1 rounded-full bg-[#F9F7EB] text-[#92400E] border border-[#FDE68A]">◷ In Review</span>
                <span className="px-3 py-1 rounded-full bg-[#F9F7EB] text-[#92400E] border border-[#FDE68A]">4 days left</span>
              </div>
            </div>
            <div className="rounded-xl bg-white border border-[#E2E8F2] p-3.5">
              <div className="text-[11px] font-bold text-[#64748B] mb-2">Applicant Profile &amp; Cycle Tags</div>
              <div className="flex flex-wrap gap-2 text-xs font-bold">
                <span className="px-3 py-1 rounded-full bg-[#EDF2FD] text-[#102BB8] border border-[#BFDBFE]">Private Company</span>
                <span className="px-3 py-1 rounded-full bg-[#EDF2FD] text-[#102BB8] border border-[#BFDBFE]">Civil Society (OSC)</span>
                <span className="px-3 py-1 rounded-full bg-[#EDF6F2] text-[#166534] border border-[#BBF7D0]">Cycle 2026 · Active</span>
              </div>
            </div>
            <div className="rounded-xl bg-white border border-[#E2E8F2] p-3.5">
              <div className="text-[11px] font-bold text-[#64748B] mb-2">UN SDG Practice Pillars</div>
              <div className="flex flex-wrap gap-2 text-xs font-bold">
                <span className="px-3 py-1 rounded-full bg-[#E0F2FE] text-[#0369A1]">ODS 4 · Education</span>
                <span className="px-3 py-1 rounded-full bg-[#DCFCE7] text-[#15803D]">ODS 13 · Climate</span>
                <span className="px-3 py-1 rounded-full bg-[#FEF3C7] text-[#B45309]">ODS 8 · Decent Work</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Light × Dark Theme Parity */}
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E7EAF2] p-4 sm:p-5">
          <div className="flex flex-wrap justify-between items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#64748B] mb-3">
            <span>Theme Parity · Light × Dark Mode</span>
            <span>Calibrated contrast for extended committee sessions</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Light */}
            <div className="rounded-2xl bg-white border border-[#DCE3EE] p-4 sm:p-5 flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <span className="font-mono text-[10.5px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#EDF2FD] text-[#102BB8] font-bold">
                  ☀ Light Mode
                </span>
                <code className="font-mono text-[11px] text-[#64748B]">#FFFFFF / #F7F9FC</code>
              </div>
              <div className="rounded-xl bg-[#F7F9FC] border border-[#E7EAF2] p-3 flex items-center justify-between gap-2">
                <div>
                  <strong className="block text-xs font-bold text-[#0C2461]">Signed Application Form</strong>
                  <span className="text-[11px] text-[#64748B]">Verified by committee</span>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] shrink-0">
                  ✓ Approved
                </span>
              </div>
              <div className="rounded-xl bg-[#FFF8F8] border border-[#FECACA] p-3 flex items-center justify-between gap-2">
                <div>
                  <strong className="block text-xs font-bold text-[#0C2461]">Proof of Local Address</strong>
                  <span className="text-[11px] text-[#64748B]">Expired (&gt;90 days) · Re-uploaded</span>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FEE2E2] text-[#B91C1C] shrink-0">
                  ! Divergence
                </span>
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-[11.5px] font-semibold text-[#64748B]">8 of 12 documents approved</span>
                <span className="text-xs font-bold px-3.5 py-1.5 rounded-lg bg-[#102BB8] text-white">Re-evaluate</span>
              </div>
            </div>

            {/* Dark */}
            <div className="rounded-2xl bg-[#0F1629] border border-[#1E293B] p-4 sm:p-5 flex flex-col gap-3 text-[#F8FAFC]">
              <div className="flex justify-between items-center">
                <span className="font-mono text-[10.5px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#60A5FA]/15 text-[#93C5FD] font-bold">
                  ☾ Dark Mode
                </span>
                <code className="font-mono text-[11px] text-[#94A3B8]">#0F1629 / #151E34</code>
              </div>
              <div className="rounded-xl bg-[#151E34] border border-white/[0.08] p-3 flex items-center justify-between gap-2">
                <div>
                  <strong className="block text-xs font-bold text-white">Signed Application Form</strong>
                  <span className="text-[11px] text-[#94A3B8]">Verified by committee</span>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#22C55E]/15 text-[#4ADE80] shrink-0">
                  ✓ Approved
                </span>
              </div>
              <div className="rounded-xl bg-[#26161C] border border-[#F87171]/35 p-3 flex items-center justify-between gap-2">
                <div>
                  <strong className="block text-xs font-bold text-white">Proof of Local Address</strong>
                  <span className="text-[11px] text-[#CBD5E1]">Expired (&gt;90 days) · Re-uploaded</span>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#EF4444]/20 text-[#F87171] shrink-0">
                  ! Divergence
                </span>
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-[11.5px] font-semibold text-[#94A3B8]">8 of 12 documents approved</span>
                <span className="text-xs font-bold px-3.5 py-1.5 rounded-lg bg-[#2563EB] text-white">Re-evaluate</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Conecta.í + Servidor — 5. Live Lottie Motion Showcase                     */
/* -------------------------------------------------------------------------- */

const conectaAnimations = [
  {
    id: 'marinho',
    title: 'Conecta.í · Navy',
    subtitle: 'Primary citizen app loading & splash transition',
    src: '/projects/conecta-i/motion/marinho.html',
    tag: 'Cidadão · Primary',
    tagClass: 'bg-[#EFF5FF] text-[#054BA1]',
  },
  {
    id: 'off',
    title: 'Conecta.í · Light',
    subtitle: 'Light-surface and neutral loading variant',
    src: '/projects/conecta-i/motion/off.html',
    tag: 'Cidadão · Light',
    tagClass: 'bg-[#FEF3C7] text-[#92400E]',
  },
  {
    id: 'servidor',
    title: 'Conecta.í · Servidor',
    subtitle: 'Dedicated teal motion variant for public servants',
    src: '/projects/conecta-i/motion/servidor.html',
    tag: 'Servidor · Teal',
    tagClass: 'bg-[#E0F2FE] text-[#0F5E78]',
  },
] as const

export function ConectaMotion() {
  const [seed, setSeed] = useState(0)

  return (
    <div className="rounded-2xl bg-gradient-to-b from-[#0A53AD] via-[#053980] to-[#03224F] p-4 sm:p-6 md:p-8 text-[#042568]">
      <div className="rounded-2xl bg-white shadow-[0_24px_60px_rgba(2,12,34,0.42)] ring-1 ring-white/15 p-5 sm:p-7 md:p-9 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#E5EAF2]">
          <div>
            <span className="inline-block font-mono text-[11px] font-medium uppercase tracking-wider text-[#054BA1] bg-[#EFF5FF] px-3 py-1 rounded-full mb-3">
              Lottie / Bodymovin · Live Vector Motion
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-[#042568]">
              Three animated states, one lightweight vector system
            </h3>
            <p className="mt-1.5 text-sm sm:text-base text-[#526480] max-w-2xl">
              Exported from After Effects via Bodymovin/Lottie so splash and loading animations stay razor-sharp on every screen density at a fraction of video file size.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSeed(s => s + 1)}
            className="self-start shrink-0 px-4 py-2 rounded-xl bg-[#042568] text-white font-mono text-xs uppercase tracking-wider hover:bg-[#054BA1] transition-colors cursor-pointer"
          >
            ↻ Replay all
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {conectaAnimations.map(anim => (
            <div
              key={`${anim.id}-${seed}`}
              className="rounded-2xl bg-[#F8FAFD] border border-[#E2E8F2] overflow-hidden flex flex-col"
            >
              <div className="aspect-square bg-white relative overflow-hidden">
                <iframe
                  src={anim.src}
                  title={anim.title}
                  loading="lazy"
                  className="size-full border-0 pointer-events-none block"
                />
              </div>
              <div className="p-4 flex flex-col gap-1.5 border-t border-[#E2E8F2]">
                <span className={`self-start text-[10.5px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full ${anim.tagClass}`}>
                  {anim.tag}
                </span>
                <strong className="text-sm font-bold text-[#042568]">{anim.title}</strong>
                <span className="text-xs text-[#526480] leading-snug">{anim.subtitle}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const conectaIcons = [
  'alert-triangle', 'announcement', 'arrows-triangle', 'auction',
  'book-of-law', 'briefcase', 'building', 'bus',
  'calendar', 'car', 'cloud-raining', 'cloud-sun',
  'construction', 'dengue', 'dgp', 'droplets',
  'drugs', 'health-attention', 'hospital', 'inspection',
  'kids', 'lightbulb', 'line-chart', 'map',
  'medical-cross', 'no-water', 'old-support', 'online-support',
  'opportunity', 'padel', 'palette', 'pawprint',
  'receipt', 'recycling-truck', 'rh', 'scales',
  'siren', 'social-justice', 'stack-of-books', 'streetlight',
  'tap', 'tides', 'trash', 'users',
  'vaccine', 'virus', 'waves', 'woman',
]

const conectaCompensatedIcons = new Set(['briefcase', 'building', 'users', 'rh'])

function ConectaIconography() {
  return (
    <div className="rounded-2xl bg-gradient-to-b from-[#0A53AD] via-[#053980] to-[#03224F] p-4 sm:p-6 md:p-8 text-[#042568]">
      <div className="rounded-2xl bg-white shadow-[0_24px_60px_rgba(2,12,34,0.42)] ring-1 ring-white/15 p-5 sm:p-7 md:p-9 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#E5EAF2]">
          <div>
            <span className="inline-block font-mono text-[11px] font-medium uppercase tracking-wider text-[#054BA1] bg-[#EFF5FF] px-3 py-1 rounded-full mb-3">
              SVG · Live Vector Set
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-[#042568]">
              48 custom icons, one consistent stroke grid
            </h3>
            <p className="mt-1.5 text-sm sm:text-base text-[#526480] max-w-2xl">
              A selection from the ~130-icon library, rendered live from SVG in unified navy so strokes stay crisp at any screen density.
            </p>
          </div>
          <div className="hidden sm:inline-flex items-center gap-2 self-start shrink-0">
            <span className="size-3 rounded-full bg-[#042568]" />
            <span className="font-mono text-[11px] text-[#526480]">#042568</span>
          </div>
        </div>

        <ul role="list" className="grid grid-cols-6 md:grid-cols-8 lg:grid-cols-12 gap-px bg-[#E2E8F2] border border-[#E2E8F2] rounded-xl overflow-hidden">
          {conectaIcons.map(name => {
            const label = name === 'dgp' || name === 'rh'
              ? name.toUpperCase()
              : name.charAt(0).toUpperCase() + name.slice(1).replaceAll('-', ' ')
            const maskImage = `url(/projects/conecta-i/icons/${name}.svg)`
            const maskSize = conectaCompensatedIcons.has(name) ? '112%' : 'contain'

            return (
              <li key={name} className="aspect-square bg-white grid place-items-center relative group [@media(hover:hover)]:hover:bg-[#EFF5FF] transition-colors duration-150">
                <span
                  role="img"
                  aria-label={label}
                  className="block size-6 md:size-7 lg:size-8 bg-[#042568] [@media(hover:hover)]:group-hover:bg-[#054BA1] transition-colors duration-150"
                  style={{
                    maskImage,
                    WebkitMaskImage: maskImage,
                    maskRepeat: 'no-repeat',
                    WebkitMaskRepeat: 'no-repeat',
                    maskPosition: 'center',
                    WebkitMaskPosition: 'center',
                    maskSize,
                    WebkitMaskSize: maskSize,
                  }}
                />
                <span aria-hidden="true" className="hidden lg:block pointer-events-none absolute bottom-1.5 inset-x-1 truncate text-center font-mono text-[10px] leading-none text-[#526480] opacity-0 [@media(hover:hover)]:group-hover:opacity-100 transition-opacity duration-150">
                  {name}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export function CaseEmbed({ id }: { id: EmbedId }) {
  switch (id) {
    case 'sigic-architecture':
      return <SigicArchitecture />
    case 'sigic-components':
      return <SigicComponents />
    case 'reconhece-cycle':
      return <ReconheceCycleFlow />
    case 'reconhece-components':
      return <ReconheceComponents />
    case 'conecta-iconography':
      return <ConectaIconography />
    case 'conecta-motion':
      return <ConectaMotion />
  }
}
