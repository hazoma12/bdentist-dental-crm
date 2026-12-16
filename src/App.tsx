import { useEffect, useMemo, useState } from 'react';
import {
  appts,
  chairs,
  DAY_HOURS,
  DAY_START,
  finance,
  invoices,
  kpis,
  money,
  monthProduction,
  offer,
  openSlots,
  patients,
  production,
  productionHours,
  productionNow,
  recalls,
  treatmentMix,
  waitlist,
  type Appt,
} from './data';

/* ---------------- icons ---------------- */
type IconProps = { size?: number };
const svg = (d: string, size = 16) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const I = {
  wave: ({ size = 18 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round">
      <path d="M3 12h1.6M6.4 8.5v7M9.6 5.5v13M12.8 9.5v5M16 6.5v11M19.2 10v4M22 12h-.6" />
    </svg>
  ),
  grid: ({ size = 15 }: IconProps) => svg('M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', size),
  users: ({ size = 15 }: IconProps) => svg('M16 20v-1.5a4 4 0 0 0-4-4H6.5a4 4 0 0 0-4 4V20M9.2 11a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2M21.5 20v-1.5a4 4 0 0 0-3-3.87M16.2 3.9a3.6 3.6 0 0 1 0 6.9', size),
  bars: ({ size = 15 }: IconProps) => svg('M5 20V11M11 20V5M17 20v-6M22 20V9', size),
  card: ({ size = 15 }: IconProps) => svg('M2.5 6.5h19v13h-19zM2.5 11h19', size),
  pulse: ({ size = 15 }: IconProps) => svg('M2 12h3.5l2-5.5 3 12L14 8l2 4h6', size),
  search: ({ size = 15 }: IconProps) => svg('M11 18.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15M20.5 20.5l-4-4', size),
  doc: ({ size = 15 }: IconProps) => svg('M6.5 2.5h7l4.5 4.5v14.5h-11.5zM13 2.5V7h4.5', size),
  bell: ({ size = 15 }: IconProps) => svg('M18 8.5a6 6 0 1 0-12 0c0 6.5-2.5 8.5-2.5 8.5h17S18 15 18 8.5M13.7 20.5a2 2 0 0 1-3.4 0', size),
  building: ({ size = 15 }: IconProps) => svg('M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M14 9.5h4a2 2 0 0 1 2 2V21M8 7.5h2M8 11.5h2M8 15.5h2M17 14h.01M17 18h.01M2 21h20', size),
  clock: ({ size = 15 }: IconProps) => svg('M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 7.5V12l3 1.8', size),
  calendar: ({ size = 16 }: IconProps) => svg('M8 2.5v3.5M16 2.5v3.5M3.5 9.5h17M5.5 4.5h13a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2z', size),
  trend: ({ size = 15 }: IconProps) => svg('M3 16.5l6-6 4 4 8-8M15 6.5h6v6', size),
  tooth: ({ size = 15 }: IconProps) => svg('M12 3.2c-2.4 0-2.9 1-4.8 1S4.2 3.7 4.2 6.1c0 3.9 1.4 4.9 1.9 8.8.3 2.4.6 5.9 2 5.9s1.2-3.9 2.4-3.9 1 3.9 2.4 3.9 1.7-3.5 2-5.9c.5-3.9 1.9-4.9 1.9-8.8 0-2.4-1-1.9-3-1.9s-2.4-1-4.8-1z', size),
  filter: ({ size = 15 }: IconProps) => svg('M4 7h16M7 12h10M10 17h4', size),
  arrowUR: ({ size = 15 }: IconProps) => svg('M7.5 16.5L16.5 7.5M9.5 7.5h7v7', size),
  arrowR: ({ size = 14 }: IconProps) => svg('M4.5 12h15M13.5 6l6 6-6 6', size),
  sparkle: ({ size = 13 }: IconProps) => svg('M12 3.5l1.9 5.4 5.6 1.9-5.6 1.9L12 18.1l-1.9-5.4L4.5 10.8l5.6-1.9z', size),
  check: ({ size = 13 }: IconProps) => svg('M4.5 12.5l4.5 4.5L19.5 6.5', size),
  x: ({ size = 13 }: IconProps) => svg('M6 6l12 12M18 6L6 18', size),
  list: ({ size = 13 }: IconProps) => svg('M8 6.5h13M8 12h13M8 17.5h13M3.5 6.5h.01M3.5 12h.01M3.5 17.5h.01', size),
  mic: ({ size = 14 }: IconProps) => svg('M12 2.5a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0v-6a3 3 0 0 1 3-3zM19 10.5v1a7 7 0 0 1-14 0v-1M12 18.5V22', size),
  chevR: ({ size = 14 }: IconProps) => svg('M9.5 5.5l6.5 6.5-6.5 6.5', size),
  phone: ({ size = 15 }: IconProps) => svg('M21 16.9v2.6a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.7 2 2 0 0 1 3.1 1.5h2.6a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L6.8 9.3a16 16 0 0 0 6 6l1.2-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z', size),
  video: ({ size = 15 }: IconProps) => svg('M15.5 9.5l6-3.5v12l-6-3.5M2.5 7.5h13v9h-13z', size),
  bolt: ({ size = 13 }: IconProps) => svg('M13 2.5L4 14h6l-1 7.5L20 10h-6l-1-7.5z', size),
};

/* ---------------- small bits ---------------- */
const TONES: Record<string, string> = {};

function Chip({ a, style, onClick }: { a: Appt; style: React.CSSProperties; onClick?: () => void }) {
  const cls =
    'chip' +
    (a.state === 'inclinic' ? ' ink' : '') +
    (a.id === 'a6' ? ' peri' : '') +
    (a.state === 'unconfirmed' ? ' warn' : '') + (a.badge ? ' hasbadge' : '') +
    (a.state === 'noshow' ? ' noshow' : '');
  return (
    <button className={cls} style={style} onClick={onClick} title={`${a.name} · ${a.detail}`}>
      {a.late ? <span className="late">{a.late}m late</span> : null}
      <span className="nm">{a.name}</span>
      <span className="dt">{a.detail}</span>
      {a.badge ? <span className="unc">Unconfirmed</span> : null}
    </button>
  );
}

function Radar({ size = 210 }: { size?: number }) {
  const cx = size / 2;
  const cy = size / 2 - 2;
  const r = size * 0.34;
  const n = kpis.length;
  const pt = (i: number, v: number) => {
    const ang = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    const rr = (v / 100) * r;
    return [cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr] as const;
  };
  const poly = (vals: number[]) => vals.map((v, i) => pt(i, v).join(',')).join(' ');
  const actual = poly(kpis.map((k) => k.value));
  const target = poly(kpis.map((k) => k.target));
  const rings = [0.25, 0.5, 0.75, 1];
  return (
    <svg width={size} height={size - 6} viewBox={`0 0 ${size} ${size - 6}`} style={{ overflow: 'visible' }}>
      {rings.map((g) => (
        <polygon
          key={g}
          points={poly(kpis.map(() => g * 100))}
          fill="none"
          stroke="#e4e7ea"
          strokeWidth={1}
        />
      ))}
      {kpis.map((_, i) => {
        const [x, y] = pt(i, 100);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#e4e7ea" strokeWidth={1} />;
      })}
      <polygon points={target} fill="none" stroke="#b9c0c7" strokeWidth={1} strokeDasharray="3 3" />
      <polygon points={actual} fill="rgba(184,203,247,.85)" stroke="#8fa3e8" strokeWidth={1.2} />
      {kpis.map((k, i) => {
        const [x, y] = pt(i, k.value);
        const below = k.value < k.target;
        return <circle key={i} cx={x} cy={y} r={2.6} fill={below ? '#d4562f' : '#151617'} />;
      })}
      {kpis.map((k, i) => {
        const ang = -Math.PI / 2 + (i * 2 * Math.PI) / n;
        const lx = cx + Math.cos(ang) * (r + 26);
        const ly = cy + Math.sin(ang) * (r + 20);
        const anchor = Math.abs(Math.cos(ang)) < 0.25 ? 'middle' : Math.cos(ang) > 0 ? 'start' : 'end';
        const below = k.value < k.target;
        return (
          <g key={k.label}>
            <text x={lx} y={ly} textAnchor={anchor} fontSize="9.5" fill="#8b929b" fontFamily="Urbanist">
              {k.label}
            </text>
            <text x={lx} y={ly + 12} textAnchor={anchor} fontSize="11.5" fontWeight="500" fill={below ? '#d4562f' : '#151617'} fontFamily="Urbanist">
              {k.value}%
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function ProductionChart({ range }: { range: 'Today' | 'Week' | 'Month' }) {
  const series = range === 'Today' ? production : range === 'Week' ? [42, 51, 47, 56, 61, 58, 64] : monthProduction.map((m) => m.value / 14);
  const labels = range === 'Today' ? productionHours : range === 'Week' ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : monthProduction.map((m) => m.label);
  const max = Math.max(...series);
  const now = range === 'Today' ? productionNow : -1;
  return (
    <div className="prod-chart">
      {series.map((v, i) => (
        <div className="pcol" key={i}>
          <div className={'pstem' + (i === now ? ' on' : '')} style={{ height: 10 + (v / max) * 74 }}>
            <span className="pdot" />
            {i === now ? <span className="ptip">{money(Math.round(v * 1000))}</span> : null}
          </div>
          <span className={'plab' + (i === now ? ' on' : '')}>{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------------- dashboard ---------------- */
function Dashboard({
  filter,
  setFilter,
  range,
  setRange,
  onSeat,
  onOffer,
  onPay,
}: {
  filter: string;
  setFilter: (f: string) => void;
  range: 'Today' | 'Week' | 'Month';
  setRange: (r: 'Today' | 'Week' | 'Month') => void;
  onSeat: () => void;
  onOffer: () => void;
  onPay: () => void;
}) {
  const counts = useMemo(() => {
    const finished = appts.filter((a) => a.state === 'finished' || a.state === 'noshow').length;
    const inclinic = appts.filter((a) => a.state === 'inclinic').length;
    const expected = appts.filter((a) => a.state === 'expected' || a.state === 'unconfirmed').length;
    return { All: appts.length, Expected: expected, 'In clinic': inclinic, Finished: finished };
  }, []);

  const visible = (a: Appt) => {
    if (filter === 'All') return true;
    if (filter === 'Expected') return a.state === 'expected' || a.state === 'unconfirmed';
    if (filter === 'In clinic') return a.state === 'inclinic';
    return a.state === 'finished' || a.state === 'noshow';
  };

  const pct = (n: number) => (n / DAY_HOURS) * 100;
  const left = (h: number) => pct(h - DAY_START) + '%';
  const width = (d: number) => pct(d) + '%';
  const nowPct = pct(11 + 40 / 60 - DAY_START);
  const next = appts.find((a) => a.id === 'a6')!;

  const prod = finance.productionToday;
  const plan = finance.plan;
  const prodPct = Math.round((prod / plan) * 100);

  return (
    <section>
      <div className="sched-top">
        <div className="tab">
          Today&rsquo;s schedule <span className="badge">{appts.length}</span>
        </div>
        <div className="pills">
          <button className="pill" onClick={() => setFilter('Expected')}>
            Waitlist <span className="n">{waitlist.length}</span>
          </button>
          <button className="pill" onClick={() => setFilter('Expected')}>
            Recalls <span className="n">{recalls.length + 5}</span>
          </button>
          <button className="pill" onClick={() => setFilter('All')}>
            No-shows <span className="n">1</span>
          </button>
        </div>
        <div className="spacer" />
        <div className="shift">
          <div className="doctors">
            <span className="stack">
              <i>MK</i>
              <i>OM</i>
              <i>IS</i>
            </span>
            3 doctors on shift
          </div>
          <div className="chairspill">
            <span className="dot" />2 of 4 chairs busy <span className="n">&middot; next free 12:30</span>
          </div>
        </div>
      </div>

      <div className="card patients">
        <div className="card-head">
          <div className="head-left">
            <span className="title-ic">
              <I.calendar size={17} />
            </span>
            <div>
              <div className="card-title">Patients Today</div>
              <div className="card-sub">{appts.length} appointments &middot; 4 chairs &middot; 3 doctors</div>
            </div>
          </div>
          <div className="head-right">
            <div className="seg small">
              {(['All', 'Expected', 'In clinic', 'Finished'] as const).map((f) => (
                <button key={f} className={filter === f ? 'on' : ''} onClick={() => setFilter(f)}>
                  {f}
                  <span className="n">{counts[f]}</span>
                </button>
              ))}
            </div>
            <button className="iconbtn on-card" onClick={() => setRange(range === 'Today' ? 'Week' : 'Today')} title="Switch range">
              <I.arrowUR />
            </button>
          </div>
        </div>

        <div className="patients-body">
          <div className="nextup">
            <div>
              <div className="k">Next up &middot; 11:30</div>
              <h3>{next.name}</h3>
              <p>{next.detail} &middot; Ch2 &middot; in lobby</p>
              <p className="dim">Waiting 10 min &middot; Dr. Melnyk</p>
            </div>
            <button className="btn-seat" onClick={onSeat}>
              Seat <I.arrowR size={13} />
            </button>
          </div>

          <div className="tl">
            <div className="tl-head">
              {Array.from({ length: DAY_HOURS + 1 }).map((_, i) => (
                <span key={i} style={{ left: `${(i / DAY_HOURS) * 100}%` }}>
                  {String(DAY_START + i).padStart(2, '0')}:00
                </span>
              ))}
              <span className="now" style={{ left: `${nowPct}%` }}>
                11:40
              </span>
            </div>
            <div className="tl-body">
              <div className="tl-lines">
                {Array.from({ length: DAY_HOURS + 1 }).map((_, i) => (
                  <i key={i} style={{ left: `${(i / DAY_HOURS) * 100}%` }} />
                ))}
              </div>
              {[1, 2, 3, 4].map((ch) => {
                const doc = chairs.find((c) => c.n === ch)!.doctor;
                return (
                  <div className="tl-row" key={ch}>
                    <div className="tl-label">
                      <b>Ch{ch}</b>
                      <span>{doc}</span>
                    </div>
                    {appts
                      .filter((a) => a.chair === ch && visible(a))
                      .map((a) => (
                        <Chip key={a.id} a={a} style={{ left: left(DAY_START + a.start), width: width(a.dur) }} />
                      ))}
                    {openSlots
                      .filter((s) => s.chair === ch)
                      .map((s) => (
                        <button
                          key={s.id}
                          className="chip dashed"
                          style={{ left: left(DAY_START + s.start), width: width(s.dur) }}
                          onClick={() => setFilter('Expected')}
                        >
                          <span className="nm">+ Open slot</span>
                          <span className="dt">{s.label}</span>
                        </button>
                      ))}
                    {ch === offer.chair ? (
                      <button
                        className="chip offer"
                        style={{ left: left(DAY_START + offer.start), width: width(offer.dur) }}
                        onClick={onOffer}
                      >
                        <I.sparkle />
                        <span className="nm">{offer.label}</span>
                        <span className="go">
                          <I.arrowR size={12} />
                        </span>
                      </button>
                    ) : null}
                  </div>
                );
              })}
              <div className="nowline" style={{ left: `${nowPct}%` }} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid3">
        <div className="card card-pad">
          <div className="chead">
            <div>
              <div className="t">Production</div>
              <div className="s">
                {range} &middot; {money(prod)} of {money(plan)}
              </div>
            </div>
            <button className="ic">
              <I.trend />
            </button>
          </div>
          <span className="pill-peri">+6% vs last Thu</span>
          <div className="big">
            {prodPct}
            <small>%</small>
          </div>
          <div className="small-note">
            {money(prod)} of {money(plan)}
            <br />
            plan for {range === 'Today' ? 'today' : range.toLowerCase()}
          </div>
          <ProductionChart range={range} />
        </div>

        <div className="card card-pad">
          <div className="chead">
            <div>
              <div className="t">Chair Utilization</div>
              <div className="s">Live &middot; 4 chairs &middot; target 75%</div>
            </div>
            <button className="ic">
              <I.tooth />
            </button>
          </div>
          <div className="big">
            78<small>%</small>
          </div>
          <div className="small-note">average occupancy target 75% &middot; +3%</div>
          <div className="chairgrid">
            {chairs.map((c) => (
              <div className={'chaircol' + (c.pct < 75 ? ' low' : '')} key={c.n}>
                <div className="cn">Ch{c.n}</div>
                <div className="cv">{c.pct}%</div>
                <div className="cd">{c.note}</div>
                <div className="bars">
                  <div className={'fill' + (c.pct < 75 ? ' low' : '')} style={{ width: `${c.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card card-pad kpi-card">
          <div className="chead">
            <div>
              <div className="t">Clinical KPIs</div>
              <div className="s">This month vs target</div>
            </div>
            <button className="ic">
              <I.pulse size={14} />
            </button>
          </div>
          <div className="radar">
            <Radar size={178} />
          </div>
          <div className="radar-note">3 of 5 below target &middot; dashed line = target</div>
          <button className="recall-btn" onClick={() => setFilter('Expected')}>
            <span>Recall 9 patients</span>
            <span className="go">
              <I.arrowR size={12} />
            </span>
          </button>
        </div>
      </div>

      <div className="card fin">
        <div className="fin-top">
          <div className="head-left">
            <span className="title-ic">
              <I.card size={16} />
            </span>
            <div>
              <div className="card-title">Financial Snapshot</div>
              <div className="card-sub">
                Today &middot; billed {money(finance.billedToday)}
              </div>
            </div>
          </div>
          <div className="head-right">
            <button className="paybtn" onClick={onPay}>
              <I.sparkle />
              Send payment links to {finance.outstandingPatients} overdue
              <span className="go">
                <I.arrowR size={12} />
              </span>
            </button>
            <button className="iconbtn on-card">
              <I.filter />
            </button>
            <button className="iconbtn on-card">
              <I.arrowUR />
            </button>
          </div>
        </div>

        <div className="fin-body">
          <div className="finbig">
            {money(finance.collected)} <em>collected</em>
          </div>
          <div className="finmetrics">
            <div className="metric">
              <div className="mv">{money(finance.avgTicket)}</div>
              <div className="ml">avg. ticket</div>
            </div>
            <div className="metric">
              <div className="mv">{money(finance.patientBalance)}</div>
              <div className="ml">patient balance</div>
            </div>
            <div className="metric">
              <div className="mv">{finance.collectionRate}%</div>
              <div className="ml">collection rate</div>
            </div>
          </div>
        </div>

        <div className="finbar-row">
          <div className="finbar">
            <div className="fill" style={{ width: '62%' }}>
              <span className="tag">
                <I.check size={11} /> Collected {money(finance.collected)}
              </span>
            </div>
          </div>
          <span className="mchip butter">
            <I.clock size={12} /> {money(finance.pending)}
          </span>
          <span className="mchip grey">
            <I.arrowUR size={12} /> {money(finance.deferred)}
          </span>
        </div>
        <div className="finlegend">
          <span>
            Collected <b>{money(finance.collected)}</b>
          </span>
          <span>
            Patient portion <b>{money(finance.patientPortion)}</b> &middot; {finance.outstandingPatients}
          </span>
        </div>
      </div>
    </section>
  );
}

/* ---------------- other screens ---------------- */
function PatientsScreen() {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState<string | null>(null);
  const rows = patients.filter((p) => (p.name + p.treatment + p.status).toLowerCase().includes(q.toLowerCase()));
  const picked = patients.find((p) => p.id === sel);
  return (
    <section className="screen">
      <div className="scr-head">
        <div>
          <div className="scr-title">Patients</div>
          <div className="scr-sub">{patients.length} active records &middot; 3 with an open balance</div>
        </div>
        <div className="head-right">
          <div className="search" style={{ width: 260 }}>
            <I.search />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search patients" />
          </div>
          <button className="ghost">
            <I.doc /> Add patient
          </button>
        </div>
      </div>
      <div className="row-2" style={{ gridTemplateColumns: picked ? '1.4fr 1fr' : '1fr' }}>
        <div className="card card-pad">
          <table className="table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Treatment</th>
                <th>Last visit</th>
                <th>Next visit</th>
                <th>Balance</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.id} onClick={() => setSel(p.id)} style={{ cursor: 'pointer' }}>
                  <td>
                    <div className="nm">{p.name}</div>
                    <div className="sub">{p.phone}</div>
                  </td>
                  <td>{p.treatment}</td>
                  <td className="sub">{p.last}</td>
                  <td>{p.next}</td>
                  <td>{p.balance ? money(p.balance) : '—'}</td>
                  <td>
                    <span
                      className={
                        'status ' +
                        (p.status === 'In clinic'
                          ? 'peri'
                          : p.status === 'In lobby'
                            ? 'ok'
                            : p.status === 'No-show'
                              ? 'warn'
                              : p.status === 'Unconfirmed'
                                ? 'wait'
                                : 'grey')
                      }
                    >
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {picked ? (
          <div className="card card-pad">
            <div className="chead">
              <div>
                <div className="t">{picked.name}</div>
                <div className="s">{picked.treatment}</div>
              </div>
              <button className="ic" onClick={() => setSel(null)}>
                <I.x size={12} />
              </button>
            </div>
            <div className="small-note" style={{ marginTop: 12 }}>
              {picked.phone}
              <br />
              Last visit {picked.last} &middot; next {picked.next}
            </div>
            <div className="finmetrics" style={{ marginTop: 16 }}>
              <div className="metric">
                <div className="mv">{picked.balance ? money(picked.balance) : '0'}</div>
                <div className="ml">balance</div>
              </div>
              <div className="metric">
                <div className="mv">{picked.status}</div>
                <div className="ml">today</div>
              </div>
            </div>
            <button className="recall-btn" style={{ marginTop: 16 }}>
              <span>Open chart</span>
              <span className="go">
                <I.arrowR size={12} />
              </span>
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function AnalyticsScreen() {
  const max = Math.max(...monthProduction.map((m) => m.value));
  return (
    <section className="screen">
      <div className="scr-head">
        <div>
          <div className="scr-title">Analytics</div>
          <div className="scr-sub">Clinic performance this quarter</div>
        </div>
        <div className="seg">
          <button>Today</button>
          <button>Week</button>
          <button className="on">Month</button>
        </div>
      </div>
      <div className="tiles">
        {[
          { v: money(968000), l: 'Production, Oct', n: '+6% vs Sep' },
          { v: '88%', l: 'Chair occupancy', n: 'target 75%' },
          { v: '4.9', l: 'Patient rating', n: '184 reviews' },
          { v: '3 of 5', l: 'KPIs below target', n: 'Acceptance, Recall, Conversion' },
        ].map((t) => (
          <div className="card tile" key={t.l}>
            <div className="card-sub">{t.l}</div>
            <div className="tv">{t.v}</div>
            <div className="tn">{t.n}</div>
          </div>
        ))}
      </div>
      <div className="row-2">
        <div className="card card-pad">
          <div className="chead">
            <div>
              <div className="t">Production by month</div>
              <div className="s">Thousands of hryvnia</div>
            </div>
            <button className="ic">
              <I.trend />
            </button>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, height: 180, marginTop: 18 }}>
            {monthProduction.map((m) => (
              <div key={m.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{ fontSize: 11, color: '#8b929b' }}>{m.value}</div>
                <div
                  style={{
                    width: '100%',
                    height: 46 + ((m.value - 690) / (max - 690)) * 104,
                    borderRadius: 10,
                    background: m.label === 'Oct' ? 'var(--ink)' : 'var(--peri)',
                  }}
                />
                <div style={{ fontSize: 11, color: '#8b929b' }}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card card-pad">
          <div className="chead">
            <div>
              <div className="t">Treatment mix</div>
              <div className="s">Share of visits, October</div>
            </div>
            <button className="ic">
              <I.bars size={14} />
            </button>
          </div>
          <div style={{ marginTop: 14 }}>
            {treatmentMix.map((t) => (
              <div key={t.label} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 5 }}>
                  <span>{t.label}</span>
                  <span style={{ color: '#8b929b' }}>{t.value}%</span>
                </div>
                <div style={{ height: 8, borderRadius: 4, background: '#e9ebee' }}>
                  <div style={{ width: `${t.value * 2.4}%`, height: '100%', borderRadius: 4, background: 'var(--peri-deep)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FinanceScreen() {
  const [paid, setPaid] = useState<string[]>([]);
  const overdue = invoices.filter((i) => i.status === 'Overdue' && !paid.includes(i.no));
  return (
    <section className="screen">
      <div className="scr-head">
        <div>
          <div className="scr-title">Finance</div>
          <div className="scr-sub">
            {overdue.length} overdue &middot; {money(invoices.filter((i) => i.status !== 'Paid').reduce((s, i) => s + i.amount, 0))} open
          </div>
        </div>
        <button className="ghost" onClick={() => setPaid(invoices.filter((i) => i.status === 'Overdue').map((i) => i.no))}>
          <I.bolt /> Send all payment links
        </button>
      </div>
      <div className="tiles">
        {[
          { v: money(finance.billedToday), l: 'Billed today' },
          { v: money(finance.collected), l: 'Collected this month' },
          { v: money(finance.patientBalance), l: 'Patient balance' },
          { v: `${finance.collectionRate}%`, l: 'Collection rate' },
        ].map((t) => (
          <div className="card tile" key={t.l}>
            <div className="card-sub">{t.l}</div>
            <div className="tv">{t.v}</div>
          </div>
        ))}
      </div>
      <div className="card card-pad" style={{ marginTop: 14 }}>
        <table className="table">
          <thead>
            <tr>
              <th>Invoice</th>
              <th>Patient</th>
              <th>Amount</th>
              <th>Due</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {invoices.map((i) => {
              const isPaid = i.status === 'Paid' || paid.includes(i.no);
              return (
                <tr key={i.no}>
                  <td className="nm">{i.no}</td>
                  <td>{i.patient}</td>
                  <td>{money(i.amount)}</td>
                  <td className="sub">{i.due}</td>
                  <td>
                    <span className={'status ' + (isPaid ? 'ok' : i.status === 'Overdue' ? 'warn' : 'grey')}>
                      {isPaid ? 'Paid' : i.status}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    {!isPaid ? (
                      <button className="ghost" style={{ height: 28, fontSize: 11.5 }} onClick={() => setPaid((p) => [...p, i.no])}>
                        Send link
                      </button>
                    ) : null}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function PulseScreen({ onAsk }: { onAsk: (q: string) => void }) {
  const feed = [
    { t: 'Maksym Lysenko is 15 min late', s: 'Root canal #46 · chair 1 · Dr. Kovai', time: '11:40', ic: <I.clock size={14} /> },
    { t: '2 of 4 chairs busy', s: 'Chair 3 frees at 12:30, chair 4 at 15:00', time: '11:38', ic: <I.tooth size={14} /> },
    { t: 'Iryna Kovalenko did not arrive', s: 'Hygiene · marked no-show · recall in 30 days', time: '10:55', ic: <I.users size={14} /> },
    { t: '3 patients are waiting for a slot', s: 'Best fit: 16:30, 60 minutes, chair 3', time: '10:42', ic: <I.sparkle size={14} /> },
    { t: 'Viktor Havryliuk has not confirmed', s: 'Crown #24 · today 16:30 · reminder sent 2h ago', time: '09:30', ic: <I.bell size={14} /> },
  ];
  return (
    <section className="screen">
      <div className="scr-head">
        <div>
          <div className="scr-title">Pulse</div>
          <div className="scr-sub">What needs a decision right now</div>
        </div>
        <div className="head-right">
          <button className="ghost" onClick={() => onAsk('What needs my attention?')}>
            <I.mic /> Ask the assistant
          </button>
        </div>
      </div>
      <div className="row-2">
        <div className="card card-pad">
          <div className="chead">
            <div className="t">Live feed</div>
            <span className="status peri">Today</span>
          </div>
          <div className="feed" style={{ marginTop: 6 }}>
            {feed.map((f) => (
              <div className="feed-item" key={f.t}>
                <span className="feed-ic">{f.ic}</span>
                <div>
                  <div className="feed-t">{f.t}</div>
                  <div className="feed-s">{f.s}</div>
                </div>
                <span className="feed-time">{f.time}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="card card-pad">
            <div className="chead">
              <div className="t">Waitlist</div>
              <span className="status wait">{waitlist.length}</span>
            </div>
            <div className="feed" style={{ marginTop: 6 }}>
              {waitlist.map((w) => (
                <div className="feed-item" key={w.name}>
                  <div>
                    <div className="feed-t">{w.name}</div>
                    <div className="feed-s">
                      {w.need} &middot; {w.note}
                    </div>
                  </div>
                  <button className="ghost" style={{ height: 28, fontSize: 11.5, marginLeft: 'auto' }} onClick={() => onAsk(`Offer a slot to ${w.name}`)}>
                    Offer
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className="card card-pad" style={{ marginTop: 14 }}>
            <div className="chead">
              <div className="t">Recalls due</div>
              <span className="status grey">{recalls.length}</span>
            </div>
            <div className="feed" style={{ marginTop: 6 }}>
              {recalls.map((r) => (
                <div className="feed-item" key={r.name}>
                  <div>
                    <div className="feed-t">{r.name}</div>
                    <div className="feed-s">
                      last {r.last} &middot; {r.due}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- app ---------------- */
const SCREENS = [
  { id: 'dashboard', label: 'Dashboard', icon: <I.grid /> },
  { id: 'patients', label: 'Patients', icon: <I.users /> },
  { id: 'analytics', label: 'Analytics', icon: <I.bars /> },
  { id: 'finance', label: 'Finance', icon: <I.card /> },
  { id: 'pulse', label: 'Pulse', icon: <I.pulse /> },
];

export default function App() {
  const params = new URLSearchParams(window.location.search);
  const [screen, setScreen] = useState(params.get('s') || 'dashboard');
  const [filter, setFilter] = useState('All');
  const [range, setRange] = useState<'Today' | 'Week' | 'Month'>('Today');
  const [toast, setToast] = useState('');
  const [voice, setVoice] = useState<'closed' | 'listening' | 'answer'>(params.get('voice') ? 'answer' : 'closed');
  const [question, setQuestion] = useState(params.get('q') || '');
  const [seated, setSeated] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (voice !== 'listening') return;
    const t = setTimeout(() => setVoice('answer'), 2200);
    return () => clearTimeout(t);
  }, [voice]);

  const ask = (q: string) => {
    setQuestion(q);
    setVoice('listening');
  };

  const nextUp = appts.find((a) => a.id === 'a6')!;

  return (
    <div className="app">
      <header className="topbar">
        <div className="nav">
          <div className="logo">
            <I.wave />
          </div>
          {SCREENS.map((s) => (
            <button key={s.id} className={'navlink' + (screen === s.id ? ' active' : '')} onClick={() => setScreen(s.id)}>
              {s.icon}
              {s.label}
            </button>
          ))}
        </div>
        <div className="topbar-right">
          <div className="search">
            <I.search />
            <input placeholder="Search patients, visits, invoices..." />
            <span className="kbd">⌘K</span>
          </div>
          <button className="ghost">
            <I.doc /> Issue invoice
          </button>
          <button className="iconbtn" onClick={() => setToast('2 reminders went out to unconfirmed patients')}>
            <I.bell />
          </button>
          <div className="avatar">EH</div>
        </div>
      </header>

      <div className="head">
        <h1 className="greet">
          Good afternoon, <span>Emma</span>
        </h1>
        <div className="meta">
          <div className="metablock">
            <span className="metaic">
              <I.building />
            </span>
            <div>
              <div className="metalabel">Clinic</div>
              <div className="metavalue">Smile Dental, Lviv</div>
            </div>
          </div>
          <div className="metablock">
            <span className="metaic">
              <I.clock />
            </span>
            <div>
              <div className="metalabel">Today</div>
              <div className="metavalue">Thu, 29 Oct &middot; 11:40</div>
            </div>
          </div>
          <div className="seg">
            {(['Today', 'Week', 'Month'] as const).map((r) => (
              <button key={r} className={range === r ? 'on' : ''} onClick={() => setRange(r)}>
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {screen === 'dashboard' && (
        <Dashboard
          filter={filter}
          setFilter={setFilter}
          range={range}
          setRange={setRange}
          onSeat={() => {
            setSeated(true);
            setToast(`${nextUp.name} seated in chair 2 · Dr. Melnyk notified`);
          }}
          onOffer={() => {
            setToast('Offer sent to 3 waitlisted patients for 16:30');
            ask('Offer 16:30 to the 3 waitlisted patients');
          }}
          onPay={() => setToast('Payment links sent to 2 overdue invoices')}
        />
      )}
      {screen === 'patients' && <PatientsScreen />}
      {screen === 'analytics' && <AnalyticsScreen />}
      {screen === 'finance' && <FinanceScreen />}
      {screen === 'pulse' && <PulseScreen onAsk={ask} />}

      {voice !== 'closed' ? (
        <div className="vpanel">
          <button className="vclose" onClick={() => setVoice('closed')}>
            <I.x />
          </button>
          <div className="vhead">
            <span>Lumi voice</span>
            <span>{voice === 'listening' ? 'Listening' : 'Answer'}</span>
          </div>
          <div className="vq">&ldquo;{question || 'What needs my attention?'}&rdquo;</div>
          {voice === 'listening' ? (
            <div className="vb-wave" style={{ height: 26 }}>
              {Array.from({ length: 26 }).map((_, i) => (
                <i key={i} style={{ animationDelay: `${i * 0.05}s`, background: 'rgba(255,255,255,.8)' }} />
              ))}
            </div>
          ) : (
            <>
              <div className="va">
                {question.toLowerCase().includes('offer') ? (
                  <>
                    Chair 3 frees at <b>12:30</b> and chair 4 at <b>15:00</b>. The 3 waitlisted patients all accept{' '}
                    <b>16:30</b>, 60 minutes with Dr. Sydorenko. I drafted the three messages; nothing is sent yet.
                  </>
                ) : question.toLowerCase().includes('attention') ? (
                  <>
                    <b>Maksym Lysenko</b> is 15 minutes late in chair 1, and <b>Viktor Havryliuk</b> has not confirmed his 16:30.
                    Chair 3 sits empty for 40 minutes at 15:00. Two invoices are overdue: {money(8400)} and {money(3100)}.
                  </>
                ) : (
                  <>
                    <b>{nextUp.name}</b> is next at <b>11:30</b> in chair 2, waiting 10 minutes for Dr. Melnyk. Chair 4 is free from
                    15:00.
                  </>
                )}
              </div>
              <div className="vchips">
                <button className="vchip" onClick={() => setToast('Draft saved to the waitlist')}>
                  Offer 16:30
                </button>
                <button className="vchip" onClick={() => setToast('Reminder sent to Viktor Havryliuk')}>
                  Remind Viktor
                </button>
                <button className="vchip" onClick={() => setToast('Payment links sent to 2 overdue invoices')}>
                  Send payment links
                </button>
              </div>
            </>
          )}
        </div>
      ) : null}

      <div className="voicebar">
        <button className="micbtn" onClick={() => (voice === 'closed' ? ask('Who is next, and is chair 4 free?') : setVoice('closed'))}>
          <I.mic />
        </button>
        <span className="vb-wave">
          {Array.from({ length: 14 }).map((_, i) => (
            <i key={i} style={{ animationDelay: `${i * 0.07}s` }} />
          ))}
        </span>
        <span className="vb-txt">
          Next availability <b>3:15</b> with Dr. Melnik
        </span>
        <span className="vb-chip">3 suggestions</span>
        <button className="micbtn" onClick={() => ask('What needs my attention?')} title="Suggestions">
          <I.list />
        </button>
        <button className="micbtn" onClick={() => setVoice('closed')} title="Close">
          <I.x />
        </button>
      </div>

      {toast ? <div className="toast">{toast}</div> : null}
    </div>
  );
}
