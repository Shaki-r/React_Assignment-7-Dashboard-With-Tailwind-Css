import { useState } from 'react';

const kpiData = {
  avgFirstReply: { hours: 30, minutes: 15 },
  avgFullResolve: { hours: 22, minutes: 40 },
  messages: '20%',
  emails: '+33%',
};

const ticketsLinePoints = [
  { label: 'Jan', x: 34, sy: 192, cy: 194.29, solved: 20, created: 19 },
  { label: 'Jan 12', x: 76.14, sy: 141.71, cy: 160, solved: 42, created: 34 },
  { label: 'Jan 22', x: 118.29, sy: 150.86, cy: 169.14, solved: 38, created: 30 },
  { label: 'Feb', x: 160.43, sy: 116.57, cy: 137.14, solved: 53, created: 44 },
  { label: 'Feb 15', x: 202.57, sy: 162.29, cy: 171.43, solved: 33, created: 29 },
  { label: 'Mar', x: 244.71, sy: 148.57, cy: 164.57, solved: 39, created: 32 },
  { label: 'Mar 18', x: 286.86, sy: 164.57, cy: 173.71, solved: 32, created: 28 },
  { label: 'Apr', x: 329, sy: 123.43, cy: 144, solved: 50, created: 41 },
  { label: 'Apr 22', x: 371.14, sy: 82.29, cy: 112, solved: 68, created: 55 },
  { label: 'May', x: 413.29, sy: 93.71, cy: 116.57, solved: 63, created: 53 },
  { label: 'May 15', x: 455.43, sy: 102.86, cy: 130.29, solved: 59, created: 47 },
  { label: 'May 24', x: 497.57, sy: 96, cy: 123.43, solved: 62, created: 50 },
  { label: 'Jun', x: 539.71, sy: 132.57, cy: 155.43, solved: 46, created: 36 },
  { label: 'Jun 18', x: 581.86, sy: 137.14, cy: 160, solved: 44, created: 34 },
  { label: 'Jul', x: 624, sy: 102.86, cy: 125.71, solved: 59, created: 49 },
];

const solvedPath =
  'M 34.00 192.00 C 41.02 183.62, 62.10 148.57, 76.14 141.71 C 90.19 134.86, 104.24 155.05, 118.29 150.86 C 132.33 146.67, 146.38 114.67, 160.43 116.57 C 174.48 118.48, 188.52 156.95, 202.57 162.29 C 216.62 167.62, 230.67 148.19, 244.71 148.57 C 258.76 148.95, 272.81 168.76, 286.86 164.57 C 300.90 160.38, 314.95 137.14, 329.00 123.43 C 343.05 109.71, 357.10 87.24, 371.14 82.29 C 385.19 77.33, 399.24 90.29, 413.29 93.71 C 427.33 97.14, 441.38 102.48, 455.43 102.86 C 469.48 103.24, 483.52 91.05, 497.57 96.00 C 511.62 100.95, 525.67 125.71, 539.71 132.57 C 553.76 139.43, 567.81 142.10, 581.86 137.14 C 595.90 132.19, 616.98 108.57, 624.00 102.86';

const createdPath =
  'M 34.00 194.29 C 41.02 188.57, 62.10 164.19, 76.14 160.00 C 90.19 155.81, 104.24 172.95, 118.29 169.14 C 132.33 165.33, 146.38 136.76, 160.43 137.14 C 174.48 137.52, 188.52 166.86, 202.57 171.43 C 216.62 176.00, 230.67 164.19, 244.71 164.57 C 258.76 164.95, 272.81 177.14, 286.86 173.71 C 300.90 170.29, 314.95 154.29, 329.00 144.00 C 343.05 133.71, 357.10 116.57, 371.14 112.00 C 385.19 107.43, 399.24 113.52, 413.29 116.57 C 427.33 119.62, 441.38 129.14, 455.43 130.29 C 469.48 131.43, 483.52 119.24, 497.57 123.43 C 511.62 127.62, 525.67 149.33, 539.71 155.43 C 553.76 161.52, 567.81 164.95, 581.86 160.00 C 595.90 155.05, 616.98 131.43, 624.00 125.71';

const yGridLevels = [
  { val: 90, y: 32 },
  { val: 80, y: 54.9 },
  { val: 70, y: 77.7 },
  { val: 60, y: 100.6 },
  { val: 50, y: 123.4 },
  { val: 40, y: 146.3 },
  { val: 30, y: 169.1 },
  { val: 20, y: 192 },
];

const monthLabels = [
  { name: 'Jan', x: 34 },
  { name: 'Feb', x: 160.4 },
  { name: 'Mar', x: 244.7 },
  { name: 'Apr', x: 329 },
  { name: 'May', x: 413.3 },
  { name: 'Jun', x: 539.7 },
  { name: 'Jul', x: 624 },
];

const ticketsByType = [
  {
    name: 'Setup',
    value: 25,
    color: '#22526B',
    textColor: '#FFFFFF',
    d: 'M 90.00 20.00 A 70 70 0 0 1 160.00 90.00 L 133.00 90.00 A 43 43 0 0 0 90.00 47.00 Z',
    lx: 129.95,
    ly: 50.05,
  },
  {
    name: 'Sales',
    value: 12,
    color: '#08E4DC',
    textColor: '#0A1A28',
    d: 'M 160.00 90.00 A 70 70 0 0 1 141.03 137.92 L 121.35 119.44 A 43 43 0 0 0 133.00 90.00 Z',
    lx: 142.53,
    ly: 110.8,
  },
  {
    name: 'Features',
    value: 19,
    color: '#112DF2',
    textColor: '#FFFFFF',
    d: 'M 141.03 137.92 A 70 70 0 0 1 64.23 155.08 L 74.17 129.98 A 43 43 0 0 0 121.35 119.44 Z',
    lx: 102.33,
    ly: 145.14,
  },
  {
    name: 'Bug',
    value: 44,
    color: '#1A73FA',
    textColor: '#FFFFFF',
    d: 'M 64.23 155.08 A 70 70 0 0 1 90.00 20.00 L 90.00 47.00 A 43 43 0 0 0 74.17 129.98 Z',
    lx: 34.5,
    ly: 79.41,
  },
];

const ticketsByTypeLegend = [
  { name: 'Sales', color: '#08E4DC' },
  { name: 'Setup', color: '#2E6A8A' },
  { name: 'Bug', color: '#1A73FA' },
  { name: 'Features', color: '#1F3EFF' },
];

const frLinePath =
  'M 6.00 120.31 C 11.70 116.33, 28.81 98.05, 40.22 96.46 C 51.63 94.87, 63.04 113.95, 74.44 110.77 C 85.85 107.59, 97.26 78.18, 108.67 77.38 C 120.07 76.59, 131.48 110.77, 142.89 106.00 C 154.30 101.23, 165.70 51.95, 177.11 48.77 C 188.52 45.59, 199.93 77.38, 211.33 86.92 C 222.74 96.46, 234.15 105.21, 245.56 106.00 C 256.96 106.79, 268.37 90.10, 279.78 91.69 C 291.19 93.28, 308.30 111.56, 314.00 115.54';

const frAreaPath = `${frLinePath} L 314.00 168 L 6.00 168 Z`;

const reLinePath =
  'M 6.00 115.54 C 11.70 118.72, 28.81 135.41, 40.22 134.62 C 51.63 133.82, 63.04 113.15, 74.44 110.77 C 85.85 108.38, 97.26 123.49, 108.67 120.31 C 120.07 117.13, 131.48 94.87, 142.89 91.69 C 154.30 88.51, 165.70 102.82, 177.11 101.23 C 188.52 99.64, 199.93 82.95, 211.33 82.15 C 222.74 81.36, 234.15 90.90, 245.56 96.46 C 256.96 102.03, 268.37 117.13, 279.78 115.54 C 291.19 113.95, 308.30 91.69, 314.00 86.92';

const reAreaPath = `${reLinePath} L 314.00 168 L 6.00 168 Z`;

const weeklyTicketsData = [
  { day: 'Mon', tickets: 55 },
  { day: 'Tue', tickets: 16 },
  { day: 'Wed', tickets: 68 },
  { day: 'Thu', tickets: 42 },
  { day: 'Fri', tickets: 82 },
  { day: 'Sat', tickets: 55 },
];

const newVsReturnedStats = {
  returnedCount: '1,200',
  returnedPercent: 62.8,
  newPercent: 37.2,
};

function Icon({ name, className = 'h-4 w-4' }) {
  const common = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  if (name === 'user') {
    return (
      <svg {...common}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c1.6-4 5-6 8-6s6.4 2 8 6" />
      </svg>
    );
  }
  if (name === 'report') {
    return (
      <svg {...common}>
        <path d="M4 20V10" />
        <path d="M10 20V4" />
        <path d="M16 20v-7" />
        <path d="M22 20H2" />
      </svg>
    );
  }
  if (name === 'channels') {
    return (
      <svg {...common}>
        <path d="M3 11l14-6v14L3 13v-2z" />
        <path d="M6 14l1.5 6" />
        <path d="M20 9a4 4 0 0 1 0 6" />
      </svg>
    );
  }
  if (name === 'ticket') {
    return (
      <svg {...common}>
        <path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-6z" />
        <path d="M13 5v14" strokeDasharray="2 3" />
      </svg>
    );
  }
  if (name === 'message') {
    return (
      <svg {...common}>
        <path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H8l-4 4V6a1 1 0 0 1 1-1z" />
        <path d="M8 9h8M8 13h5" />
      </svg>
    );
  }
  if (name === 'mail') {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    );
  }
  if (name === 'download') {
    return (
      <svg {...common}>
        <path d="M12 3v12" />
        <path d="M7 10l5 5 5-5" />
        <path d="M5 20h14" />
      </svg>
    );
  }
  if (name === 'ellipsis') {
    return (
      <svg {...common} fill="currentColor" stroke="none">
        <circle cx="5" cy="12" r="2" />
        <circle cx="12" cy="12" r="2" />
        <circle cx="19" cy="12" r="2" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}

const navGroups = [
  { id: 'profile', title: 'PROFILE', icon: 'user', items: [] },
  {
    id: 'report',
    title: 'REPORT',
    icon: 'report',
    items: [
      { id: 'Graphs', label: 'Graphs' },
      { id: 'Texts', label: 'Texts' },
    ],
  },
  {
    id: 'channels',
    title: 'CHANNELS',
    icon: 'channels',
    items: [
      { id: 'Email', label: 'Email' },
      { id: 'Phone Call', label: 'Phone Call' },
      { id: 'Online Chat', label: 'Online Chat' },
    ],
  },
  {
    id: 'status',
    title: 'TICKETS STATUS',
    icon: 'ticket',
    items: [
      { id: 'Created', label: 'Created' },
      { id: 'Open', label: 'Open' },
      { id: 'Responded', label: 'Responded' },
      { id: 'Solved', label: 'Solved', badge: 'new' },
      { id: 'Other', label: 'Other' },
      { id: 'Deleted', label: 'Deleted' },
    ],
  },
];

export default function App() {
  const [activeItem, setActiveItem] = useState('Graphs');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showStatement, setShowStatement] = useState(false);
  const [hoveredLineIdx, setHoveredLineIdx] = useState(null);
  const [hoveredType, setHoveredType] = useState(null);
  const [hoveredBar, setHoveredBar] = useState(null);

  const handleDownloadReport = () => {
    const csvRows = [
      'Day,Tickets',
      ...weeklyTicketsData.map((row) => `${row.day},${row.tickets}`),
    ];
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'full-tickets-report.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const activeLinePoint =
    hoveredLineIdx !== null ? ticketsLinePoints[hoveredLineIdx] : null;

  return (
    <div
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#2D2C40] p-0 text-white lg:p-8"
      style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}
    >
      {/* Decorative background circles */}
      <div className="pointer-events-none fixed -left-16 -top-24 hidden h-80 w-80 rounded-full bg-[#644E7C]/60 lg:block" />
      <div className="pointer-events-none fixed -bottom-24 -right-12 hidden h-96 w-96 rounded-full bg-[#2E465E]/70 lg:block" />

      {/* Main dashboard shell */}
      <div className="relative z-10 flex min-h-screen w-full max-w-[1260px] overflow-hidden bg-[#121324] shadow-2xl lg:min-h-[760px] lg:rounded-[28px]">
        {/* Mobile sidebar backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/60 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 flex w-[230px] shrink-0 flex-col justify-between border-r border-white/5 bg-[#1B1B32] transition-transform duration-200 lg:static lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
        >
          <div className="overflow-y-auto py-7">
            <h1 className="px-6 pb-6 text-[17px] font-semibold tracking-tight text-white">
              CRM Dashboard
            </h1>

            <nav className="flex flex-col">
              {navGroups.map((group) => (
                <div
                  key={group.id}
                  className="border-b border-white/5 py-3.5 last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (group.items.length === 0) {
                        setActiveItem(group.title);
                        setSidebarOpen(false);
                      }
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 px-6 py-1.5 text-left text-[11px] font-semibold tracking-wider text-[#CB5CE5] transition hover:text-[#E58CFF]"
                  >
                    <Icon name={group.icon} className="h-[15px] w-[15px]" />
                    <span>{group.title}</span>
                  </button>

                  {group.items.length > 0 && (
                    <ul className="mt-1 flex flex-col">
                      {group.items.map((item) => {
                        const isActive = activeItem === item.id;
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => {
                                setActiveItem(item.id);
                                setSidebarOpen(false);
                              }}
                              className={`relative flex w-full cursor-pointer items-center justify-between py-2 pl-6 pr-5 text-left text-[11px] transition ${isActive
                                  ? 'font-medium text-white'
                                  : 'text-[#B5B8D4] hover:bg-white/5 hover:text-white'
                                }`}
                              style={
                                isActive
                                  ? {
                                    background:
                                      'linear-gradient(90deg, rgba(87,52,107,0.92) 0%, rgba(58,42,86,0.55) 60%, transparent 100%)',
                                  }
                                  : undefined
                              }
                            >
                              {isActive && (
                                <>
                                  <span
                                    className="absolute inset-y-0 left-0 w-[4px]"
                                    style={{
                                      background:
                                        'linear-gradient(180deg, #F15CC6 0%, #B05DF7 100%)',
                                    }}
                                  />
                                  <span className="absolute left-[4px] top-1/2 -translate-y-1/2 border-y-[5px] border-l-[6px] border-y-transparent border-l-[#D960E5]" />
                                </>
                              )}
                              <span className="pl-2">{item.label}</span>
                              {item.badge && (
                                <span
                                  className="rounded-full px-2.5 py-0.5 text-[10px] font-medium leading-none text-white"
                                  style={{
                                    background:
                                      'linear-gradient(90deg, #B852F6 0%, #ED4BBF 100%)',
                                  }}
                                >
                                  {item.badge}
                                </span>
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              ))}
            </nav>
          </div>

          {/* PDF report download section */}
          <div className="border-t border-white/5 px-5 pb-6 pt-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-white">
                Full Tickets Report
              </span>
              <span
                className="rounded px-1.5 py-0.5 text-[8px] font-bold uppercase text-white"
                style={{
                  background:
                    'linear-gradient(90deg, #F05BA4 0%, #CA4DE5 100%)',
                }}
              >
                PDF
              </span>
            </div>
            <p className="mb-3 mt-1 text-[10px] text-[#7D81A3]">
              Download report
            </p>
            <button
              type="button"
              onClick={handleDownloadReport}
              className="flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-2.5 text-[11px] font-medium text-white shadow-lg transition hover:opacity-90"
              style={{
                background:
                  'linear-gradient(90deg, #EF55BB 0%, #B453F4 55%, #9864F8 100%)',
              }}
            >
              <span>Download</span>
              <Icon name="download" className="h-3.5 w-3.5" />
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-x-hidden p-4 sm:p-6 lg:p-7">
          {/* Mobile header */}
          <div className="mb-4 flex items-center justify-between lg:hidden">
            <h2 className="text-base font-semibold text-white">CRM Dashboard</h2>
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="rounded-lg bg-[#1E2039] p-2 text-white"
            >
              <Icon name="menu" className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            {/* Left Main Column */}
            <div className="flex flex-col gap-5 xl:col-span-8">
              {/* Top KPI Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div
                  className="flex min-h-[118px] flex-col justify-between rounded-2xl p-5 text-white shadow-lg"
                  style={{
                    background:
                      'linear-gradient(135deg, #F15DC6 0%, #BE64F6 52%, #8C7CF9 100%)',
                  }}
                >
                  <p className="text-[11px] font-medium text-white/85">
                    Avg First Reply Time
                  </p>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[38px] font-bold leading-none tracking-tight">
                      {kpiData.avgFirstReply.hours}
                    </span>
                    <span className="mr-1.5 text-xs text-white/80">h</span>
                    <span className="text-[38px] font-bold leading-none tracking-tight">
                      {kpiData.avgFirstReply.minutes}
                    </span>
                    <span className="text-xs text-white/80">min</span>
                  </div>
                </div>

                <div
                  className="flex min-h-[118px] flex-col justify-between rounded-2xl p-5 text-white shadow-lg"
                  style={{
                    background:
                      'linear-gradient(135deg, #16E5D4 0%, #1DB2EA 52%, #587EF7 100%)',
                  }}
                >
                  <p className="text-[11px] font-medium text-white/85">
                    Avg Full Resolve Time
                  </p>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[38px] font-bold leading-none tracking-tight">
                      {kpiData.avgFullResolve.hours}
                    </span>
                    <span className="mr-1.5 text-xs text-white/80">h</span>
                    <span className="text-[38px] font-bold leading-none tracking-tight">
                      {kpiData.avgFullResolve.minutes}
                    </span>
                    <span className="text-xs text-white/80">min</span>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-3">
                  <div className="flex flex-1 items-center justify-between rounded-2xl border border-white/5 bg-[#1B1D35] px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-8 w-8 items-center justify-center rounded-full text-white"
                        style={{
                          background:
                            'linear-gradient(135deg, #F05FB8 0%, #C84CE2 100%)',
                        }}
                      >
                        <Icon name="message" className="h-3.5 w-3.5" />
                      </div>
                      <span className="text-xs font-medium text-[#C8CBE6]">
                        Messages
                      </span>
                    </div>
                    <span className="rounded-full bg-[#322949] px-2.5 py-1 text-[10px] font-semibold text-[#C8AECB]">
                      {kpiData.messages}
                    </span>
                  </div>

                  <div className="flex flex-1 items-center justify-between rounded-2xl border border-white/5 bg-[#1B1D35] px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-8 w-8 items-center justify-center rounded-full text-white"
                        style={{
                          background:
                            'linear-gradient(135deg, #17DFD3 0%, #2993F0 100%)',
                        }}
                      >
                        <Icon name="mail" className="h-3.5 w-3.5" />
                      </div>
                      <span className="text-xs font-medium text-[#C8CBE6]">
                        Emails
                      </span>
                    </div>
                    <span className="rounded-full bg-[#1C3649] px-2.5 py-1 text-[10px] font-semibold text-[#60DCEB]">
                      {kpiData.emails}
                    </span>
                  </div>
                </div>
              </div>

              {/* Tickets Created vs Tickets Solved Line Chart */}
              <div className="rounded-2xl border border-white/5 bg-[#1A1C33] p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-xs font-semibold text-white">
                    Tickets Created vs Tickets Solved
                  </h2>
                  <div className="flex items-center gap-5 text-[10px] text-[#9EA2C3]">
                    <div className="flex items-center gap-2">
                      <span>Tickets Solved</span>
                      <span className="inline-block h-[2px] w-5 bg-[#2DD4F7]" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span>Tickets Created</span>
                      <span className="inline-block w-5 border-t-2 border-dotted border-[#C054E8]" />
                    </div>
                  </div>
                </div>

                <div className="relative h-[220px] w-full">
                  <svg
                    viewBox="0 0 640 218"
                    className="h-full w-full overflow-visible"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="solvedLineGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#1FD6F0" />
                        <stop offset="50%" stopColor="#3BAAF8" />
                        <stop offset="100%" stopColor="#5D8CFA" />
                      </linearGradient>
                      <linearGradient id="maxBadgeGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#EC5BBF" />
                        <stop offset="100%" stopColor="#9A60F8" />
                      </linearGradient>
                    </defs>

                    {yGridLevels.map((g) => (
                      <g key={g.val}>
                        <line
                          x1="32"
                          x2="628"
                          y1={g.y}
                          y2={g.y}
                          stroke="#282B4A"
                          strokeWidth="1"
                        />
                        <text
                          x="22"
                          y={g.y + 3}
                          textAnchor="end"
                          fill="#6E7296"
                          fontSize="9"
                        >
                          {g.val}
                        </text>
                      </g>
                    ))}

                    {monthLabels.map((m) => (
                      <text
                        key={m.name}
                        x={m.x}
                        y="212"
                        textAnchor="middle"
                        fill="#6E7296"
                        fontSize="10"
                      >
                        {m.name}
                      </text>
                    ))}

                    {/* Created dotted line */}
                    <path
                      d={createdPath}
                      fill="none"
                      stroke="#C156F0"
                      strokeWidth="1.9"
                      strokeDasharray="2 5"
                      strokeLinecap="round"
                    />

                    {/* Solved solid line */}
                    <path
                      d={solvedPath}
                      fill="none"
                      stroke="url(#solvedLineGrad)"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                    />

                    {/* Highlighted Max 68 Peak */}
                    <circle
                      cx="371.14"
                      cy="82.29"
                      r="9"
                      fill="#193A52"
                      opacity="0.85"
                    />
                    <circle cx="371.14" cy="82.29" r="4.5" fill="#24E9DC" />
                    <g>
                      <rect
                        x="298"
                        y="40"
                        width="76"
                        height="24"
                        rx="5"
                        fill="url(#maxBadgeGrad)"
                      />
                      <polygon
                        points="356,64 366,64 364,72"
                        fill="#B65EF7"
                      />
                      <text
                        x="336"
                        y="55.5"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="10"
                        fontWeight="600"
                      >
                        Max - 68 ↑
                      </text>
                    </g>

                    {/* Hover crosshair */}
                    {activeLinePoint && (
                      <g pointerEvents="none">
                        <line
                          x1={activeLinePoint.x}
                          x2={activeLinePoint.x}
                          y1="32"
                          y2="192"
                          stroke="#ffffff"
                          strokeOpacity="0.15"
                          strokeDasharray="3 3"
                        />
                        <circle
                          cx={activeLinePoint.x}
                          cy={activeLinePoint.sy}
                          r="4.5"
                          fill="#22E8DF"
                          stroke="#10263B"
                          strokeWidth="2.5"
                        />
                        <circle
                          cx={activeLinePoint.x}
                          cy={activeLinePoint.cy}
                          r="4"
                          fill="#C156F0"
                        />
                      </g>
                    )}

                    {/* Invisible hover zones */}
                    {ticketsLinePoints.map((pt, i) => (
                      <rect
                        key={pt.label}
                        x={pt.x - 18}
                        y="26"
                        width="36"
                        height="172"
                        fill="transparent"
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredLineIdx(i)}
                        onMouseLeave={() => setHoveredLineIdx(null)}
                      />
                    ))}
                  </svg>

                  {activeLinePoint && (
                    <div
                      className="pointer-events-none absolute top-2 z-20 -translate-x-1/2 rounded-xl border border-white/10 bg-[#232544] px-3 py-2 text-[10px] shadow-xl"
                      style={{
                        left: `${Math.min(Math.max((activeLinePoint.x / 640) * 100, 14), 86)}%`,
                      }}
                    >
                      <p className="font-semibold text-white">
                        {activeLinePoint.label}
                      </p>
                      <p className="text-[#2DD4F7]">
                        Solved: {activeLinePoint.solved}
                      </p>
                      <p className="text-[#D27BF5]">
                        Created: {activeLinePoint.created}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Two Donut Charts */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {/* Tickets By Type */}
                <div className="rounded-2xl border border-white/5 bg-[#1A1C33] p-5">
                  <h2 className="mb-3 text-xs font-semibold text-white">
                    Tickets By Type
                  </h2>
                  <div className="flex items-center justify-between gap-2">
                    <div className="relative h-[180px] w-[180px] shrink-0">
                      <svg viewBox="0 0 180 180" className="h-full w-full">
                        {ticketsByType.map((seg) => (
                          <g
                            key={seg.name}
                            className="cursor-pointer transition-opacity"
                            style={{
                              opacity:
                                hoveredType && hoveredType !== seg.name ? 0.5 : 1,
                            }}
                            onMouseEnter={() => setHoveredType(seg.name)}
                            onMouseLeave={() => setHoveredType(null)}
                          >
                            <path d={seg.d} fill={seg.color} />
                            <text
                              x={seg.lx}
                              y={seg.ly}
                              textAnchor="middle"
                              dominantBaseline="central"
                              fill={seg.textColor}
                              fontSize="10"
                              fontWeight="700"
                            >
                              {seg.value}%
                            </text>
                          </g>
                        ))}
                      </svg>
                      {hoveredType && (
                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                          <span className="text-[10px] text-[#9EA2C3]">
                            {hoveredType}
                          </span>
                          <span className="text-sm font-bold text-white">
                            {
                              ticketsByType.find((t) => t.name === hoveredType)
                                ?.value
                            }
                            %
                          </span>
                        </div>
                      )}
                    </div>

                    <ul className="flex flex-1 flex-col gap-2.5 pl-2">
                      {ticketsByTypeLegend.map((item) => (
                        <li
                          key={item.name}
                          className="flex cursor-pointer items-center gap-2.5 text-[11px] text-[#B7BAD6] transition hover:text-white"
                          onMouseEnter={() => setHoveredType(item.name)}
                          onMouseLeave={() => setHoveredType(null)}
                        >
                          <span
                            className="h-3 w-3 rounded-full border-[3px]"
                            style={{ borderColor: item.color }}
                          />
                          <span>{item.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* New Tickets vs Returned Tickets */}
                <div className="rounded-2xl border border-white/5 bg-[#1A1C33] p-5">
                  <h2 className="mb-3 text-xs font-semibold text-white">
                    New Tickets vs Returned Tickets
                  </h2>
                  <div className="flex items-center justify-between gap-2">
                    <div className="relative h-[180px] w-[180px] shrink-0">
                      <svg viewBox="0 0 180 180" className="h-full w-full">
                        <defs>
                          <linearGradient
                            id="returnedRingGrad"
                            x1="0"
                            y1="0"
                            x2="1"
                            y2="1"
                          >
                            <stop offset="0%" stopColor="#F219C6" />
                            <stop offset="100%" stopColor="#A622F5" />
                          </linearGradient>
                          <linearGradient
                            id="newRingGrad"
                            x1="0"
                            y1="0"
                            x2="1"
                            y2="1"
                          >
                            <stop offset="0%" stopColor="#C138FF" />
                            <stop offset="100%" stopColor="#7C2CE8" />
                          </linearGradient>
                        </defs>

                        {/* Background track */}
                        <circle
                          cx="90"
                          cy="90"
                          r="59"
                          fill="none"
                          stroke="#232642"
                          strokeWidth="14"
                        />

                        {/* Outer Returned Tickets ring (62.8%) */}
                        <circle
                          cx="90"
                          cy="90"
                          r="59"
                          fill="none"
                          stroke="url(#returnedRingGrad)"
                          strokeWidth="14"
                          strokeDasharray="232.80 137.90"
                          strokeLinecap="round"
                          transform="rotate(60 90 90)"
                        />

                        {/* Inner New Tickets ring (37.2%) */}
                        <circle
                          cx="90"
                          cy="90"
                          r="46"
                          fill="none"
                          stroke="url(#newRingGrad)"
                          strokeWidth="6"
                          strokeDasharray="107.52 181.51"
                          strokeLinecap="round"
                          transform="rotate(-90 90 90)"
                        />
                      </svg>

                      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="text-[9px] text-[#9EA2C3]">
                          Returned Tickets
                        </span>
                        <span className="mt-0.5 text-sm font-semibold text-white">
                          {newVsReturnedStats.returnedCount}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col gap-3 self-end pb-2">
                      <div className="flex items-start gap-2">
                        <span className="mt-1 h-3 w-3 shrink-0 rounded-full border-[3px] border-[#9B36F6]" />
                        <div>
                          <p className="text-[10px] font-semibold text-[#C6A8F0]">
                            {newVsReturnedStats.newPercent}%
                          </p>
                          <p className="text-[10px] text-[#B7BAD6]">
                            New Tickets
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <span className="mt-1 h-3 w-3 shrink-0 rounded-full border-[3px] border-[#EE1CC7]" />
                        <div>
                          <p className="text-[10px] font-semibold text-[#F08EDB]">
                            {newVsReturnedStats.returnedPercent}%
                          </p>
                          <p className="text-[10px] text-[#B7BAD6]">
                            Returned Tickets
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-5 xl:col-span-4">
              {/* First Reply and Full Resolve Time Area Chart */}
              <div className="flex flex-col justify-between rounded-2xl border border-white/5 bg-[#1A1C33] p-5">
                <h2 className="mb-3 text-xs font-semibold text-white">
                  First Reply and Full Resolve Time
                </h2>

                <div className="h-[195px] w-full">
                  <svg
                    viewBox="0 0 320 180"
                    className="h-full w-full"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient
                        id="firstReplyAreaGrad"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#16E2DE" stopOpacity="0.62" />
                        <stop offset="100%" stopColor="#163056" stopOpacity="0.06" />
                      </linearGradient>
                      <linearGradient
                        id="fullResolveAreaGrad"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#995BF8" stopOpacity="0.72" />
                        <stop offset="100%" stopColor="#2B2E66" stopOpacity="0.06" />
                      </linearGradient>
                      <linearGradient
                        id="areaPeakBadgeGrad"
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="0"
                      >
                        <stop offset="0%" stopColor="#18E0CE" />
                        <stop offset="100%" stopColor="#2B91EF" />
                      </linearGradient>
                    </defs>

                    <path d={frAreaPath} fill="url(#firstReplyAreaGrad)" />
                    <path
                      d={frLinePath}
                      fill="none"
                      stroke="#2CE8F0"
                      strokeWidth="1.6"
                    />

                    <path d={reAreaPath} fill="url(#fullResolveAreaGrad)" />
                    <path
                      d={reLinePath}
                      fill="none"
                      stroke="#8E6BF9"
                      strokeWidth="1.6"
                    />

                    {/* Peak Dot & Badge */}
                    <circle
                      cx="177.11"
                      cy="48.77"
                      r="8"
                      fill="#1B435D"
                      opacity="0.9"
                    />
                    <circle cx="177.11" cy="48.77" r="4" fill="#26ECE2" />
                    <g>
                      <rect
                        x="108"
                        y="6"
                        width="70"
                        height="31"
                        rx="5"
                        fill="url(#areaPeakBadgeGrad)"
                      />
                      <text
                        x="143"
                        y="17"
                        textAnchor="middle"
                        fill="rgba(255,255,255,0.88)"
                        fontSize="7.5"
                      >
                        06 October
                      </text>
                      <text
                        x="143"
                        y="30"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="10.5"
                        fontWeight="700"
                      >
                        2.5 hours
                      </text>
                    </g>
                  </svg>
                </div>

                <button
                  type="button"
                  onClick={() => setShowStatement(true)}
                  className="mt-4 flex w-full cursor-pointer items-center justify-between rounded-lg bg-[#252842] px-4 py-2.5 text-[11px] font-medium text-[#BDC0DC] transition hover:bg-[#2E3252]"
                >
                  <span>View full statement</span>
                  <Icon name="ellipsis" className="h-4 w-4 text-[#26D9EB]" />
                </button>
              </div>

              {/* Number of Tickets / Week Day Bar Chart */}
              <div className="flex flex-1 flex-col rounded-2xl border border-white/5 bg-[#1A1C33] p-5">
                <h2 className="mb-4 text-xs font-semibold text-white">
                  Number of Tickets / Week Day
                </h2>

                <div className="relative flex flex-1 flex-col justify-end min-h-[240px]">
                  {/* Horizontal gridlines */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-7 top-0 flex flex-col justify-between">
                    {[0, 1, 2, 3, 4, 5].map((line) => (
                      <div key={line} className="w-full border-t border-[#252844]" />
                    ))}
                  </div>

                  {/* Bars */}
                  <div className="relative z-10 grid h-[215px] grid-cols-6 items-end gap-2 px-1">
                    {weeklyTicketsData.map((row) => (
                      <div
                        key={row.day}
                        className="group relative flex h-full flex-col items-center justify-end"
                        onMouseEnter={() => setHoveredBar(row.day)}
                        onMouseLeave={() => setHoveredBar(null)}
                      >
                        {hoveredBar === row.day && (
                          <div className="absolute -top-6 whitespace-nowrap rounded-md border border-white/10 bg-[#232544] px-2 py-0.5 text-[10px] font-semibold text-[#2CE8F0] shadow-lg">
                            {row.tickets}
                          </div>
                        )}
                        <div className="flex h-full w-full items-end justify-center border-r border-[#252844]/60 last:border-r-0">
                          <div
                            className="w-3.5 cursor-pointer rounded-t-[4px] transition-opacity duration-150 group-hover:opacity-85"
                            style={{
                              height: `${row.tickets}%`,
                              background:
                                'linear-gradient(180deg, #0CEEE0 0%, #1DB1F2 55%, #5855E8 100%)',
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* X-axis labels */}
                  <div className="grid grid-cols-6 gap-2 px-1 pt-2.5 text-center text-[10px] text-[#7B7FA4]">
                    {weeklyTicketsData.map((row) => (
                      <span key={row.day}>{row.day}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Statement Modal */}
      {showStatement && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setShowStatement(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-white/10 bg-[#1B1D35] p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-sm font-semibold">Reply & Resolve Statement</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#B7BAD6]">
              Average first reply time is <strong>30h 15min</strong> and average
              full resolve time is <strong>22h 40min</strong>. Fastest recorded
              peak was <strong>2.5 hours</strong> on <strong>06 October</strong>.
            </p>
            <button
              type="button"
              onClick={() => setShowStatement(false)}
              className="mt-5 cursor-pointer rounded-xl px-4 py-2 text-xs font-medium text-white hover:opacity-90"
              style={{
                background: 'linear-gradient(90deg, #EF55BB 0%, #9864F8 100%)',
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

