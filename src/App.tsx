import { useEffect, useMemo, useRef, useState } from 'react';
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
  type ApptState,
} from './data';

/* ---------------- icons ---------------- */
type IconProps = { size?: number };
const svg = (d: string, size = 16) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d={d} />
  </svg>
);

const I = {
  wave: ({ size = 18 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" aria-hidden="true" focusable="false">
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

/* Runs a local action with a busy state so a second click cannot fire it twice. */
function useAction(fn: () => void, ms = 600) {
  const [busy, setBusy] = useState(false);
  const run = () => {
    if (busy) return;
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      fn();
    }, ms);
  };
  return { busy, run };
}

/* clock time for an offset in hours after DAY_START */
const NOW = 2 + 40 / 60; // 11:40, the demo clock
const hhmm = (h: number) => {
  const m = Math.round((DAY_START + h) * 60);
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};
const span = (h: number) => {
  const mins = Math.round(h * 60);
  const hrs = Math.floor(mins / 60);
  return hrs ? `${hrs} h${mins % 60 ? ` ${mins % 60} min` : ''}` : `${mins} min`;
};
const doctorOf = (chair: number) => chairs.find((c) => c.n === chair)!.doctor;

function EmptyNote({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="empty">
      <p className="empty-t">{title}</p>
      {sub ? <p className="empty-s">{sub}</p> : null}
    </div>
  );
}

function Chip({ a, style, onClick, next }: { a: Appt; style: React.CSSProperties; onClick?: () => void; next?: boolean }) {
  const cls =
    'chip' +
    (a.state === 'inclinic' ? ' ink' : '') +
    (next ? ' peri' : '') +
    (a.state === 'unconfirmed' ? ' warn' : '') +
    (a.state === 'noshow' ? ' noshow' : '') +
    (a.dur < 0.75 ? ' short' : '');
  return (
    <button
      className={cls}
      style={style}
      onClick={onClick}
      title={`${a.name} · ${a.detail}`}
      aria-label={`${a.name}, ${a.detail}, ${Math.round(a.dur * 60)} minutes${a.late ? `, ${a.late} minutes late` : ''}${a.state === 'noshow' ? ', no-show' : ''}${a.badge && a.state === 'unconfirmed' ? ', unconfirmed' : ''}${next ? ', next up' : ''}`}
    >
      {a.late ? <span className="late">{a.late}m late</span> : null}
      <span className="nm">{a.name}</span>
      <span className="dt">{a.detail}</span>
      {a.badge && a.state === 'unconfirmed' ? <span className="unc">Unconfirmed</span> : null}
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
    <svg width={size} height={size - 6} viewBox={`0 0 ${size} ${size - 6}`} style={{ overflow: 'visible' }} aria-hidden="true" focusable="false">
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
      <polygon points={target} fill="none" stroke="#848b94" strokeWidth={1} strokeDasharray="3 3" />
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
            <text x={lx} y={ly} textAnchor={anchor} fontSize="11.5" fill="#5b626b" fontFamily="Urbanist, ui-sans-serif, system-ui, sans-serif">
              {k.label}
            </text>
            <text x={lx} y={ly + 13} textAnchor={anchor} fontSize="12.5" fontWeight="500" fill={below ? '#b8431f' : '#151617'} fontFamily="Urbanist, ui-sans-serif, system-ui, sans-serif">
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
    <div
      className="prod-chart"
      role="img"
      aria-label={`Production by ${range.toLowerCase()}: ${series.map((v, i) => `${labels[i]} ${Math.round(v)}`).join(', ')}`}
    >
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
  appts,
  nextUp,
  arrived,
  onCheckIn,
  filter,
  setFilter,
  range,
  setRange,
  onSeat,
  onOffer,
  onPay,
  go,
}: {
  appts: Appt[];
  nextUp?: Appt;
  arrived: boolean;
  onCheckIn: () => void;
  go: (screen: string) => void;
  filter: string;
  setFilter: (f: string) => void;
  range: 'Today' | 'Week' | 'Month';
  setRange: (r: 'Today' | 'Week' | 'Month') => void;
  onSeat: () => void;
  onOffer: () => void;
  onPay: () => void;
}) {
  const seatAct = useAction(arrived ? onSeat : onCheckIn);
  const payAct = useAction(onPay);

  const counts = useMemo(() => {
    const finished = appts.filter((a) => a.state === 'finished' || a.state === 'noshow').length;
    const inclinic = appts.filter((a) => a.state === 'inclinic').length;
    const expected = appts.filter((a) => a.state === 'expected' || a.state === 'unconfirmed').length;
    return { All: appts.length, Expected: expected, 'In clinic': inclinic, Finished: finished };
  }, [appts]);
  const busyChairs = new Set(appts.filter((a) => a.state === 'inclinic').map((a) => a.chair)).size;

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
          <button className="pill" onClick={() => go('pulse')}>
            Waitlist <span className="n">{waitlist.length}</span>
          </button>
          <button className="pill" onClick={() => go('pulse')}>
            Recalls <span className="n">{recalls.length}</span>
          </button>
          <button className="pill" onClick={() => setFilter('Finished')}>
            No-shows <span className="n">{appts.filter((a) => a.state === 'noshow').length}</span>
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
            <span className="dot" />{busyChairs} of 4 chairs busy <span className="n">&middot; next free 12:00</span>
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
              <div className="card-title">Patients today</div>
              <div className="card-sub">{appts.length} appointments &middot; 4 chairs &middot; 3 doctors</div>
            </div>
          </div>
          <div className="head-right">
            <div className="seg small" role="group" aria-label="Filter appointments">
              {(['All', 'Expected', 'In clinic', 'Finished'] as const).map((f) => (
                <button key={f} className={filter === f ? 'on' : ''} aria-pressed={filter === f} onClick={() => setFilter(f)}>
                  {f}
                  <span className="n">{counts[f]}</span>
                </button>
              ))}
            </div>
            <button className="iconbtn on-card" onClick={() => go('patients')} title="Open patients" aria-label="Open the patient list">
              <I.arrowUR />
            </button>
          </div>
        </div>

        <div className="patients-body">
          <div className={'nextup' + (nextUp ? '' : ' done')} aria-live="polite">
            {nextUp ? (
              <>
                <div>
                  <div className="k">Next up &middot; {hhmm(nextUp.start)}</div>
                  <h3>{nextUp.name}</h3>
                  <p>
                    {nextUp.detail} &middot; Ch{nextUp.chair} &middot; {arrived ? 'in lobby' : 'not checked in yet'}
                  </p>
                  <p className="dim">
                    {arrived
                      ? NOW > nextUp.start
                        ? `Waiting ${Math.round((NOW - nextUp.start) * 60)} min`
                        : 'Checked in early'
                      : nextUp.state === 'unconfirmed'
                        ? 'Visit not confirmed'
                        : `Due in ${span(nextUp.start - NOW)}`}{' '}
                    &middot; Dr. {doctorOf(nextUp.chair)}
                  </p>
                </div>
                <button
                  className="btn-seat"
                  onClick={seatAct.run}
                  aria-busy={seatAct.busy || undefined}
                  aria-label={arrived ? `Seat ${nextUp.name} in chair ${nextUp.chair}` : `Check in ${nextUp.name}`}
                >
                  {arrived ? 'Seat' : 'Check in'}{' '}
                  <span aria-hidden="true">{seatAct.busy ? <span className="spinner" /> : arrived ? <I.arrowR size={13} /> : <I.check size={13} />}</span>
                </button>
              </>
            ) : (
              <div>
                <div className="k">Next up</div>
                <h3>No one waiting</h3>
                <p>Every patient today is seated or finished.</p>
              </div>
            )}
          </div>

          <div className="tl-scroll">
          <div className="tl">
            <div className="tl-head">
              {Array.from({ length: DAY_HOURS + 1 }).map((_, i) => (
                <span key={i} className={i === DAY_HOURS ? 'end' : undefined} style={{ left: `${(i / DAY_HOURS) * 100}%` }}>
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
                        <Chip key={a.id} a={a} next={a.id === nextUp?.id} style={{ left: left(DAY_START + a.start), width: width(a.dur) }} />
                      ))}
                    {openSlots
                      .filter((s) => s.chair === ch)
                      .map((s) => (
                        <button
                          key={s.id}
                          className={'chip dashed' + (s.dur < 0.75 ? ' short' : '')}
                          style={{ left: left(DAY_START + s.start), width: width(s.dur) }}
                          onClick={() => go('pulse')}
                          title={`Open slot, ${s.label}: offer it to the waitlist`}
                          aria-label={`Open slot, ${s.label}, chair ${ch}`}
                        >
                          {s.dur < 0.75 ? (
                            <span className="nm">+{s.label.replace(' min', 'm')}</span>
                          ) : (
                            <>
                              <span className="nm">+ Open slot</span>
                              <span className="dt">{s.label}</span>
                            </>
                          )}
                        </button>
                      ))}
                    {ch === offer.chair ? (
                      <button
                        className="chip offer"
                        style={{ left: left(DAY_START + offer.start), width: width(offer.dur) }}
                        onClick={onOffer}
                        title={`${offer.label} to ${offer.sub}`}
                        aria-label={`${offer.label} to the waitlist, ${offer.sub}`}
                      >
                        <I.sparkle />
                        <span className="txt">
                          <span className="nm">{offer.label}</span>
                          <span className="dt">{offer.sub}</span>
                        </span>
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
                        <button className="ic" aria-label="Expand the chart">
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
              <div className="t">Chair utilization</div>
              <div className="s">Live &middot; 4 chairs &middot; target 75%</div>
            </div>
                        <button className="ic" aria-label="Chair utilization details">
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
            <button className="ic" aria-label="Clinical KPI details">
              <I.pulse size={14} />
            </button>
          </div>
          <div className="radar">
            <Radar size={178} />
            <ul className="sr-only">
              {kpis.map((k) => (
                <li key={k.label}>
                  {k.label}: {k.value}%, target {k.target}%
                </li>
              ))}
            </ul>
          </div>
          <div className="radar-note">3 of 5 below target &middot; dashed line = target</div>
          <button className="recall-btn" onClick={() => go('pulse')}>
            <span>Recall {recalls.length} patients</span>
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
              <div className="card-title">Financial snapshot</div>
              <div className="card-sub">
                Today &middot; billed {money(finance.billedToday)}
              </div>
            </div>
          </div>
          <div className="head-right">
            <button className="paybtn" onClick={payAct.run} aria-busy={payAct.busy || undefined}>
              <I.sparkle />
              Send payment links to {finance.outstandingPatients} overdue
              <span className="go" aria-hidden="true">
                {payAct.busy ? <span className="spinner" /> : <I.arrowR size={12} />}
              </span>
            </button>
            <button className="iconbtn on-card" aria-label="Filter the financial snapshot">
              <I.filter />
            </button>
            <button className="iconbtn on-card" aria-label="Open finance" onClick={() => go('finance')}>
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
function PatientsScreen({ initialQuery = '' }: { initialQuery?: string }) {
  const [q, setQ] = useState(initialQuery);
  useEffect(() => setQ(initialQuery), [initialQuery]);
  const [sel, setSel] = useState<string | null>(null);
  const rows = patients.filter((p) => (p.name + p.treatment + p.status).toLowerCase().includes(q.toLowerCase()));
  const picked = patients.find((p) => p.id === sel);
  return (
    <section className="screen">
      <div className="scr-head">
        <div>
          <h2 className="scr-title">Patients</h2>
          <div className="scr-sub">
            {patients.length} active records &middot; {patients.filter((p) => p.balance > 0).length} with an open balance
          </div>
        </div>
        <div className="head-right">
          <div className="search inline">
            <I.search />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search patients"
              aria-label="Search patients"
              type="search"
            />
          </div>
          <button className="ghost">
            <I.users /> Add patient
          </button>
        </div>
      </div>
      <div className="row-2" style={{ gridTemplateColumns: picked ? '1.4fr 1fr' : '1fr' }}>
        <div className="card card-pad">
          <div className="tablewrap">
          <table className="table stack">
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
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <div className="empty">
                      <p className="empty-t">No patients match &ldquo;{q}&rdquo;</p>
                      <p className="empty-s">Try a name, a treatment or a status.</p>
                      <button className="ghost" onClick={() => setQ('')}>
                        Clear search
                      </button>
                    </div>
                  </td>
                </tr>
              ) : null}
              {rows.map((p) => (
                <tr
                  key={p.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={sel === p.id}
                  onClick={() => setSel(p.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSel(p.id);
                    }
                  }}
                >
                  <td>
                    <div className="nm">{p.name}</div>
                    <div className="sub phone">{p.phone}</div>
                  </td>
                  <td>{p.treatment}</td>
                  <td className="sub" data-label="Last visit">{p.last}</td>
                  <td data-label="Next">{p.next}</td>
                  <td className="num cell-end2">{p.balance ? money(p.balance) : '—'}</td>
                  <td className="cell-end">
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
        </div>
        {picked ? (
          <div className="card card-pad">
            <div className="chead">
              <div>
                <div className="t">{picked.name}</div>
                <div className="s">{picked.treatment}</div>
              </div>
              <button className="ic" onClick={() => setSel(null)} aria-label="Close the patient details">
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
                <div className="mv">{picked.balance ? money(picked.balance) : '—'}</div>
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
  const [range, setRange] = useState<'Today' | 'Week' | 'Month'>('Month');
  // one chart, three ranges: hourly today, daily this week, monthly this half-year (thousands of hryvnia)
  const series =
    range === 'Today'
      ? production.map((v, i) => ({ label: productionHours[i], value: v, on: i === productionNow }))
      : range === 'Week'
        ? [42, 51, 47, 56, 61, 58, 64].map((v, i) => ({ label: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i], value: v, on: i === 3 }))
        : monthProduction.map((m, i) => ({ label: m.label, value: m.value, on: i === monthProduction.length - 1 }));
  const max = Math.max(...series.map((m) => m.value));
  const min = Math.min(...series.map((m) => m.value));
  const fmt = (v: number) => (range === 'Today' ? v.toFixed(1) : String(Math.round(v)));
  const titles = { Today: 'Production by hour', Week: 'Production by day', Month: 'Production by month' };
  return (
    <section className="screen">
      <div className="scr-head">
        <div>
          <h2 className="scr-title">Analytics</h2>
          <div className="scr-sub">Clinic performance, October</div>
        </div>
        <div className="seg" role="group" aria-label="Chart range">
          {(['Today', 'Week', 'Month'] as const).map((r) => (
            <button key={r} className={range === r ? 'on' : ''} aria-pressed={range === r} onClick={() => setRange(r)}>
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="tiles">
        {[
          { v: money(968000), l: 'Production, Oct', n: '+6% vs Sep' },
          { v: '78%', l: 'Chair occupancy', n: 'target 75%' },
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
              <div className="t">{titles[range]}</div>
              <div className="s">Thousands of hryvnia</div>
            </div>
            <button className="ic" aria-label="Expand the chart">
              <I.trend />
            </button>
          </div>
          <div
            className="colchart"
            role="img"
            aria-label={`${titles[range]}: ${series.map((m) => `${m.label} ${fmt(m.value)}`).join(', ')}`}
          >
            {series.map((m) => (
              <div key={m.label} className={'col' + (m.on ? ' on' : '')} aria-hidden="true">
                <div className="cv">{fmt(m.value)}</div>
                <div className="bar" style={{ height: 30 + ((m.value - min) / (max - min || 1)) * 110 }} />
                <div className="cl">{m.label}</div>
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
            <button className="ic" aria-label="Treatment mix details">
              <I.bars size={14} />
            </button>
          </div>
          <div className="mix">
            {treatmentMix.map((t) => (
              <div key={t.label} className="mix-row">
                <div className="mix-top">
                  <span>{t.label}</span>
                  <span>{t.value}%</span>
                </div>
                <div className="mix-track">
                  <div className="mix-fill" style={{ width: `${(t.value / treatmentMix[0].value) * 100}%` }} />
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
  // sending a payment link does not make an invoice paid: it shows "Link sent" until the money arrives
  const [sent, setSent] = useState<string[]>([]);
  const sendAll = useAction(() => setSent(invoices.filter((i) => i.status !== 'Paid').map((i) => i.no)));
  const overdue = invoices.filter((i) => i.status === 'Overdue');
  const unsent = invoices.filter((i) => i.status !== 'Paid' && !sent.includes(i.no));
  return (
    <section className="screen">
      <div className="scr-head">
        <div>
          <h2 className="scr-title">Finance</h2>
          <div className="scr-sub">
            {overdue.length} overdue &middot; {money(invoices.filter((i) => i.status !== 'Paid').reduce((s, i) => s + i.amount, 0))} open
            {sent.length ? <> &middot; {sent.length} links sent</> : null}
          </div>
        </div>
        <button className="ghost" onClick={sendAll.run} aria-busy={sendAll.busy || undefined} disabled={!unsent.length}>
          <span aria-hidden="true">{sendAll.busy ? <span className="spinner" /> : <I.bolt />}</span> Send all payment links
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
        <div className="tablewrap">
        <table className="table stack">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Amount</th>
              <th>Due</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {invoices.map((i) => {
              const isPaid = i.status === 'Paid';
              const isSent = sent.includes(i.no);
              return (
                <tr key={i.no}>
                  <td>
                    <div className="nm">{i.patient}</div>
                    <div className="sub">{i.no}</div>
                  </td>
                  <td className="num cell-end">{money(i.amount)}</td>
                  <td className="sub" data-label={isPaid ? undefined : 'Due'}>{isPaid ? '' : i.due}</td>
                  <td>
                    <span className={'status ' + (isPaid ? 'ok' : isSent ? 'peri' : i.status === 'Overdue' ? 'warn' : 'grey')}>
                      {isPaid ? 'Paid' : isSent ? `${i.status === 'Overdue' ? 'Overdue' : 'Open'} · link sent` : i.status}
                    </span>
                  </td>
                  <td className="cell-end2" style={{ textAlign: 'right' }}>
                    {!isPaid ? (
                      <button className="ghost sm" onClick={() => setSent((p) => (p.includes(i.no) ? p : [...p, i.no]))} disabled={isSent}>
                        {isSent ? 'Sent' : 'Send link'}
                      </button>
                    ) : null}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        </div>
      </div>
    </section>
  );
}

function PulseScreen({ onAsk }: { onAsk: (q: string) => void }) {
  const feed = [
    { t: 'Maksym Lysenko is 15 min late', s: 'Root canal #46 · chair 1 · Dr. Kovai', time: '11:40', ic: <I.clock size={14} /> },
    { t: '2 of 4 chairs busy', s: 'Chair 2 frees at 12:00, chair 3 at 12:30', time: '11:38', ic: <I.tooth size={14} /> },
    { t: 'Iryna Kovalenko did not arrive', s: 'Hygiene · marked no-show · recall in 30 days', time: '10:55', ic: <I.users size={14} /> },
    { t: '3 patients are waiting for a slot', s: 'Best fit: 16:30, 60 minutes, chair 3', time: '10:42', ic: <I.sparkle size={14} /> },
    { t: 'Viktor Havryliuk has not confirmed', s: 'Crown #24 · today 16:30 · reminder sent 2h ago', time: '09:30', ic: <I.bell size={14} /> },
  ];
  return (
    <section className="screen">
      <div className="scr-head">
        <div>
          <h2 className="scr-title">Pulse</h2>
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
              {waitlist.length === 0 ? <EmptyNote title="No one is waiting for a slot" sub="New requests land here." /> : null}
              {waitlist.map((w) => (
                <div className="feed-item" key={w.name}>
                  <div>
                    <div className="feed-t">{w.name}</div>
                    <div className="feed-s">
                      {w.need} &middot; {w.note}
                    </div>
                  </div>
                  <button className="ghost sm" style={{ marginLeft: 'auto' }} onClick={() => onAsk(`Offer a slot to ${w.name}`)}>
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
              {recalls.length === 0 ? <EmptyNote title="No recalls due this week" /> : null}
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
  const [overrides, setOverrides] = useState<Record<string, ApptState>>({});
  const [arrivedIds, setArrivedIds] = useState<string[]>(['a6']);
  const [undo, setUndo] = useState<null | { run: () => void; for: string }>(null);
  const [patientQuery, setPatientQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);
  const micRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const firstRender = useRef(true);
  const panelOpen = voice !== 'closed';

  useEffect(() => {
    const label = SCREENS.find((s) => s.id === screen)?.label ?? 'Dashboard';
    document.title = `${label} · Bdentist`;
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    mainRef.current?.focus();
  }, [screen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === 'Escape' && document.activeElement === searchRef.current) {
        searchRef.current?.blur();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (panelOpen) closeRef.current?.focus();
  }, [panelOpen]);

  const closePanel = () => {
    setVoice('closed');
    micRef.current?.focus();
  };

  const onPanelKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closePanel();
      return;
    }
    if (e.key !== 'Tab' || !panelRef.current) return;
    const items = panelRef.current.querySelectorAll<HTMLElement>('button, [href], input, [tabindex]:not([tabindex="-1"])');
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  useEffect(() => {
    if (!toast) {
      setUndo(null);
      return;
    }
    const t = setTimeout(() => setToast(''), undo?.for === toast ? 5000 : 2600);
    return () => clearTimeout(t);
  }, [toast, undo]);

  useEffect(() => {
    if (voice !== 'listening') return;
    const t = setTimeout(() => setVoice('answer'), 2200);
    return () => clearTimeout(t);
  }, [voice]);

  const ask = (q: string) => {
    setQuestion(q);
    setVoice('listening');
  };

  const dayAppts = useMemo(() => appts.map((a) => (overrides[a.id] ? { ...a, state: overrides[a.id] } : a)), [overrides]);
  // the hero card shows the earliest visit that has not started: seat it, and the next one moves up
  const nextUp = dayAppts
    .filter((a) => a.state === 'expected' || a.state === 'unconfirmed')
    .sort((x, y) => x.start - y.start)[0];
  const nextArrived = !!nextUp && arrivedIds.includes(nextUp.id);
  const notify = (text: string, revert?: () => void) => {
    setToast(text);
    setUndo(revert ? { run: revert, for: text } : null);
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="app">
      <header className="topbar">
        <nav className="nav" aria-label="Sections">
          <div className="logo" aria-hidden="true">
            <I.wave />
          </div>
          {SCREENS.map((s) => (
            <button
              key={s.id}
              className={'navlink' + (screen === s.id ? ' active' : '')}
              aria-current={screen === s.id ? 'page' : undefined}
              onClick={() => setScreen(s.id)}
            >
              {s.icon}
              {s.label}
            </button>
          ))}
        </nav>
        <div className="topbar-right">
          <div className="search">
            <I.search />
            <input
              ref={searchRef}
              placeholder="Search patients, visits, invoices..."
              aria-label="Search patients, visits and invoices. Press Enter to search."
              type="search"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setPatientQuery(e.currentTarget.value.trim());
                  setScreen('patients');
                }
              }}
            />
            <span className="kbd" aria-hidden="true">
              ⌘K
            </span>
          </div>
          <button className="ghost" onClick={() => setScreen('finance')}>
            <I.doc /> <span className="lbl">Issue invoice</span>
          </button>
          <button
            className="iconbtn"
            aria-label="Reminders"
            onClick={() => setToast('2 reminders went out to unconfirmed patients')}
          >
            <I.bell />
          </button>
          <div className="avatar" role="img" aria-label="Signed in as Emma H.">
            EH
          </div>
        </div>
      </header>

      <main id="main" ref={mainRef} tabIndex={-1}>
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
              <div className="metavalue">
                <time dateTime="2020-10-29T11:40">Thu, 29 Oct &middot; 11:40</time>
              </div>
            </div>
          </div>
          {screen === 'dashboard' ? (
          <div className="seg" role="group" aria-label="Reporting range">
            {(['Today', 'Week', 'Month'] as const).map((r) => (
              <button key={r} className={range === r ? 'on' : ''} aria-pressed={range === r} onClick={() => setRange(r)}>
                {r}
              </button>
            ))}
          </div>
          ) : null}
        </div>
      </div>

      {screen === 'dashboard' && (
        <Dashboard
          appts={dayAppts}
          nextUp={nextUp}
          arrived={nextArrived}
          onCheckIn={() => {
            if (!nextUp) return;
            const id = nextUp.id;
            setArrivedIds((xs) => [...xs, id]);
            notify(`${nextUp.name} checked in`, () => setArrivedIds((xs) => xs.filter((x) => x !== id)));
          }}
          filter={filter}
          setFilter={setFilter}
          range={range}
          setRange={setRange}
          onSeat={() => {
            if (!nextUp) return;
            const id = nextUp.id;
            setOverrides((o) => ({ ...o, [id]: 'inclinic' }));
            notify(`${nextUp.name} seated in chair ${nextUp.chair} · Dr. ${doctorOf(nextUp.chair)} notified`, () =>
              setOverrides((o) => {
                const rest = { ...o };
                delete rest[id];
                return rest;
              }),
            );
          }}
          onOffer={() => {
            setToast('Offer sent to 3 waitlisted patients for 16:30');
            ask('Offer 16:30 to the 3 waitlisted patients');
          }}
          onPay={() => setToast('Payment links sent to 2 overdue invoices')}
          go={setScreen}
        />
      )}
      {screen === 'patients' && <PatientsScreen initialQuery={patientQuery} />}
      {screen === 'analytics' && <AnalyticsScreen />}
      {screen === 'finance' && <FinanceScreen />}
      {screen === 'pulse' && <PulseScreen onAsk={ask} />}
      </main>

      {panelOpen ? (
        <div
          className="vpanel"
          role="dialog"
          aria-modal="true"
          aria-label="Lumi voice assistant"
          ref={panelRef}
          onKeyDown={onPanelKey}
        >
          <button className="vclose" ref={closeRef} onClick={closePanel} aria-label="Close the assistant">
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
              <div className="va" aria-live="polite">
                {question.toLowerCase().includes('offer') ? (
                  <>
                    Chair 2 frees at <b>12:00</b> and chair 3 at <b>12:30</b>. The 3 waitlisted patients all accept{' '}
                    <b>16:30</b>, 60 minutes with Dr. Sydorenko. I drafted the three messages; nothing is sent yet.
                  </>
                ) : question.toLowerCase().includes('attention') ? (
                  <>
                    <b>Maksym Lysenko</b> is 15 minutes late in chair 1, and <b>Viktor Havryliuk</b> has not confirmed his 16:30.
                    Chair 3 sits empty for 40 minutes at 15:00. Two invoices are overdue: {money(8400)} and {money(3100)}.
                  </>
                ) : (
                  <>
                    {nextUp ? (
                      <>
                        <b>{nextUp.name}</b> is next at <b>{hhmm(nextUp.start)}</b> in chair {nextUp.chair} with Dr. {doctorOf(nextUp.chair)}
                        {nextArrived ? ', already in the lobby' : ', not checked in yet'}.
                      </>
                    ) : (
                      <>Every patient today is seated or finished.</>
                    )}{' '}
                    Chair 4 has a 90-minute opening at <b>16:00</b>.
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
        <button
          className="micbtn"
          ref={micRef}
          aria-label={panelOpen ? 'Close the assistant' : 'Ask Lumi'}
          onClick={() => (panelOpen ? closePanel() : ask('Who is next, and is chair 4 free?'))}
        >
          <I.mic />
        </button>
        <span className="vb-wave">
          {Array.from({ length: 14 }).map((_, i) => (
            <i key={i} style={{ animationDelay: `${i * 0.07}s` }} />
          ))}
        </span>
        <span className="vb-txt">
          Next open slot <b>12:00</b> &middot; chair 2, Dr. Melnyk
        </span>
        <span className="vb-chip">3 suggestions</span>
        <button className="micbtn" onClick={() => ask('What needs my attention?')} title="Suggestions" aria-label="Show suggestions">
          <I.list />
        </button>
        {panelOpen ? (
          <button className="micbtn" onClick={closePanel} title="Close" aria-label="Close the assistant">
            <I.x />
          </button>
        ) : null}
      </div>

      {toast ? (
        <div className="toast" role="status" aria-live="polite">
          {toast}
          {undo?.for === toast ? (
            <button
              className="toast-undo"
              onClick={() => {
                undo.run();
                setToast('');
              }}
            >
              Undo
            </button>
          ) : null}
        </div>
      ) : null}
      </div>
    </>
  );
}
