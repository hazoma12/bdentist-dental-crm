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
  sliders: ({ size = 15 }: IconProps) => svg('M4 7h9M17 7h3M15 5v4M4 17h3M11 17h9M9 15v4', size),
  send: ({ size = 14 }: IconProps) => svg('M21 3L10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z', size),
  user: ({ size = 14 }: IconProps) => svg('M19.5 20.5v-1.5a4 4 0 0 0-4-4h-7a4 4 0 0 0-4 4v1.5M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8', size),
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

function Chip({ a, style, onClick, next, open }: { a: Appt; style: React.CSSProperties; onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void; next?: boolean; open?: boolean }) {
  const cls =
    'chip' +
    (a.state === 'inclinic' ? ' ink' : '') +
    (next ? ' peri' : '') +
    (a.state === 'unconfirmed' ? ' warn' : '') +
    (a.state === 'noshow' ? ' noshow' : '') +
    (a.dur < 0.75 ? ' short' : '') +
    (open ? ' open' : '');
  return (
    <button
      className={cls}
      style={style}
      onClick={onClick}
      aria-haspopup="dialog"
      aria-expanded={open}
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
          style={{ stroke: 'var(--radar-grid)' }}
          strokeWidth={1}
        />
      ))}
      {kpis.map((_, i) => {
        const [x, y] = pt(i, 100);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} style={{ stroke: 'var(--radar-grid)' }} strokeWidth={1} />;
      })}
      <polygon points={target} fill="none" style={{ stroke: 'var(--radar-target)' }} strokeWidth={1} strokeDasharray="3 3" />
      <polygon points={actual} style={{ fill: 'var(--radar-fill)', stroke: 'var(--radar-stroke)' }} strokeWidth={1.2} />
      {kpis.map((k, i) => {
        const [x, y] = pt(i, k.value);
        const below = k.value < k.target;
        return <circle key={i} cx={x} cy={y} r={2.6} style={{ fill: below ? 'var(--ember)' : 'var(--ink)' }} />;
      })}
      {kpis.map((k, i) => {
        const ang = -Math.PI / 2 + (i * 2 * Math.PI) / n;
        const lx = cx + Math.cos(ang) * (r + 26);
        const ly = cy + Math.sin(ang) * (r + 20);
        const anchor = Math.abs(Math.cos(ang)) < 0.25 ? 'middle' : Math.cos(ang) > 0 ? 'start' : 'end';
        const below = k.value < k.target;
        return (
          <g key={k.label}>
            <text x={lx} y={ly} textAnchor={anchor} fontSize="11.5" style={{ fill: 'var(--muted)' }} fontFamily="Urbanist, ui-sans-serif, system-ui, sans-serif">
              {k.label}
            </text>
            <text x={lx} y={ly + 13} textAnchor={anchor} fontSize="12.5" fontWeight="500" style={{ fill: below ? 'var(--warn-ink)' : 'var(--ink)' }} fontFamily="Urbanist, ui-sans-serif, system-ui, sans-serif">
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
  occupant,
  onFinish,
  onVisit,
  openVisit,
  offerSent,
  paySent,
}: {
  appts: Appt[];
  nextUp?: Appt;
  arrived: boolean;
  onCheckIn: () => void;
  occupant?: Appt;
  onFinish: (a: Appt) => void;
  onVisit: (a: Appt, el: HTMLElement) => void;
  openVisit?: string;
  offerSent: boolean;
  paySent: boolean;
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

  // the timeline scrolls sideways on narrow screens: fade the edge that has more to show
  const tlRef = useRef<HTMLDivElement>(null);
  const [fade, setFade] = useState({ l: false, r: false });
  useEffect(() => {
    const el = tlRef.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setFade((f) => {
        const next = { l: el.scrollLeft > 2, r: max - el.scrollLeft > 2 };
        return next.l === f.l && next.r === f.r ? f : next;
      });
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', update);
      ro.disconnect();
    };
  }, []);
  const blocked = arrived && !!occupant;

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
                    {blocked
                      ? `Chair ${nextUp.chair} busy: ${occupant!.name} is still in`
                      : arrived
                      ? NOW > nextUp.start
                        ? `Waiting ${Math.round((NOW - nextUp.start) * 60)} min`
                        : 'Checked in early'
                      : nextUp.state === 'unconfirmed'
                        ? 'Visit not confirmed'
                        : `Due in ${span(nextUp.start - NOW)}`}{' '}
                    &middot; Dr. {doctorOf(nextUp.chair)}
                  </p>
                </div>
                <div className="hero-acts">
                  <button
                    className="btn-seat"
                    onClick={seatAct.run}
                    disabled={blocked}
                    aria-busy={seatAct.busy || undefined}
                    aria-label={
                      blocked
                        ? `Chair ${nextUp.chair} is busy, ${nextUp.name} cannot be seated yet`
                        : arrived
                          ? `Seat ${nextUp.name} in chair ${nextUp.chair}`
                          : `Check in ${nextUp.name}`
                    }
                  >
                    {blocked ? `Chair ${nextUp.chair} busy` : arrived ? 'Seat' : 'Check in'}{' '}
                    {blocked ? null : (
                      <span aria-hidden="true">{seatAct.busy ? <span className="spinner" /> : arrived ? <I.arrowR size={13} /> : <I.check size={13} />}</span>
                    )}
                  </button>
                  {blocked ? (
                    <button className="btn-text" onClick={() => onFinish(occupant!)}>
                      Finish {occupant!.name.split(' ')[0]}&rsquo;s visit
                    </button>
                  ) : null}
                </div>
              </>
            ) : (
              <div>
                <div className="k">Next up</div>
                <h3>No one waiting</h3>
                <p>Every patient today is seated or finished.</p>
              </div>
            )}
          </div>

          <div ref={tlRef} className={'tl-scroll' + (fade.l ? ' fade-l' : '') + (fade.r ? ' fade-r' : '')}>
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
                        <Chip
                          key={a.id}
                          a={a}
                          next={a.id === nextUp?.id}
                          open={a.id === openVisit}
                          onClick={(e) => onVisit(a, e.currentTarget)}
                          style={{ left: left(DAY_START + a.start), width: width(a.dur) }}
                        />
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
                        className={'chip offer' + (offerSent ? ' sent' : '')}
                        style={{ left: left(DAY_START + offer.start), width: width(offer.dur) }}
                        onClick={onOffer}
                        title={offerSent ? 'Offer sent, waiting for replies' : `${offer.label} to ${offer.sub}`}
                        aria-label={offerSent ? '16:30 offer sent to the waitlist, waiting for replies' : `${offer.label} to the waitlist, ${offer.sub}`}
                      >
                        {offerSent ? <I.check /> : <I.sparkle />}
                        <span className="txt">
                          <span className="nm">{offerSent ? 'Offer sent' : offer.label}</span>
                          <span className="dt">{offerSent ? 'waiting for replies' : offer.sub}</span>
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
            <ul className="kpi-list">
              {kpis.map((k) => (
                <li key={k.label} className={k.value < k.target ? 'low' : undefined}>
                  <span className="kl">{k.label}</span>
                  <span className="kv">
                    {k.value}%<small> of {k.target}%</small>
                  </span>
                  <span className="kb" aria-hidden="true">
                    <i style={{ width: `${k.value}%` }} />
                    <b style={{ left: `${k.target}%` }} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="radar-note">
            {kpis.filter((k) => k.value < k.target).length} of {kpis.length} below target &middot; dashed line = target
          </div>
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
            <button className="paybtn" onClick={payAct.run} aria-busy={payAct.busy || undefined} disabled={paySent}>
              {paySent ? <I.check /> : <I.sparkle />}
              {paySent ? `Payment links sent to ${finance.outstandingPatients}` : `Send payment links to ${finance.outstandingPatients} overdue`}
              {paySent ? null : (
                <span className="go" aria-hidden="true">
                  {payAct.busy ? <span className="spinner" /> : <I.arrowR size={12} />}
                </span>
              )}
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
          <table className="table stacked">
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
        <table className="table stacked">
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

/* ---------------- display settings: theme and density ---------------- */
type Theme = 'light' | 'dark' | 'system';
type Density = 'comfortable' | 'compact';
const store = {
  get(k: string) {
    try {
      return window.localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set(k: string, v: string) {
    try {
      window.localStorage.setItem(k, v);
    } catch {
      /* private mode: the choice lasts for this visit only */
    }
  },
};

function DisplayMenu({
  theme,
  setTheme,
  density,
  setDensity,
}: {
  theme: Theme;
  setTheme: (t: Theme) => void;
  density: Density;
  setDensity: (d: Density) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);
  return (
    <div className="dwrap" ref={wrap}>
      <button
        ref={btn}
        className={'iconbtn' + (open ? ' on' : '')}
        aria-label="Display settings"
        aria-expanded={open}
        aria-controls="display-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <I.sliders />
      </button>
      {open ? (
        <div className="dmenu" id="display-menu" role="group" aria-label="Display settings">
          <div className="dlabel" id="dl-theme">
            Theme
          </div>
          <div className="seg small" role="group" aria-labelledby="dl-theme">
            {(['light', 'dark', 'system'] as const).map((t) => (
              <button key={t} className={theme === t ? 'on' : ''} aria-pressed={theme === t} onClick={() => setTheme(t)}>
                {t === 'system' ? 'Auto' : t[0].toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
          <div className="dlabel" id="dl-density">
            Density
          </div>
          <div className="seg small" role="group" aria-labelledby="dl-density">
            {(['comfortable', 'compact'] as const).map((d) => (
              <button key={d} className={density === d ? 'on' : ''} aria-pressed={density === d} onClick={() => setDensity(d)}>
                {d[0].toUpperCase() + d.slice(1)}
              </button>
            ))}
          </div>
          <p className="dnote">Saved on this device.</p>
        </div>
      ) : null}
    </div>
  );
}

/* ---------------- visit card: opens from a chip on the timeline ---------------- */
type VisitActs = {
  arrived: boolean;
  reminded: boolean;
  occupant?: Appt;
  onCheckIn: () => void;
  onSeat: () => void;
  onFinish: () => void;
  onNoShow: () => void;
  onRemind: () => void;
  onPatient: () => void;
  onInvoice: () => void;
  onWaitlist: () => void;
  onFinishOccupant: () => void;
  onClose: () => void;
};

function VisitSheet({ a, acts }: { a: Appt; acts: VisitActs }) {
  const ref = useRef<HTMLDivElement>(null);
  const p = patients.find((x) => x.name === a.name);
  const waiting = a.state === 'expected' || a.state === 'unconfirmed';
  const label =
    a.state === 'inclinic'
      ? ['In the chair', 'peri']
      : a.state === 'finished'
        ? ['Finished', 'ok']
        : a.state === 'noshow'
          ? ['No-show', 'warn']
          : acts.arrived
            ? ['In the lobby', 'wait']
            : a.state === 'unconfirmed'
              ? [acts.reminded ? 'Reminder sent' : 'Not confirmed', 'warn']
              : ['Expected', 'grey'];
  // focus the first action on open, and again when an action removes the button that had focus
  useEffect(() => {
    if (ref.current && !ref.current.contains(document.activeElement)) {
      ref.current.querySelector<HTMLElement>('.vs-acts button:not([disabled])')?.focus();
    }
  }, [a.id, a.state, acts.arrived, acts.reminded]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') acts.onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });
  return (
    <div className="vsheet" role="dialog" aria-labelledby="vs-name" ref={ref}>
      <button className="vs-close" onClick={acts.onClose} aria-label="Close the visit card">
        <I.x />
      </button>
      <div className="vs-k">
        {hhmm(a.start)} to {hhmm(a.start + a.dur)} &middot; Chair {a.chair} &middot; Dr. {doctorOf(a.chair)}
      </div>
      <h3 id="vs-name">{a.name}</h3>
      <div className="vs-sub">
        {a.state === 'noshow' && p ? p.treatment : a.detail}
        <span className={'status ' + label[1]}>{label[0]}</span>
      </div>
      {a.late ? <p className="vs-note">Started {a.late} minutes late.</p> : null}
      {p ? (
        <dl className="vs-facts">
          <div>
            <dt>Phone</dt>
            <dd>{p.phone}</dd>
          </div>
          <div>
            <dt>Balance</dt>
            <dd className={p.balance ? 'owe' : undefined}>{p.balance ? money(p.balance) : 'Paid up'}</dd>
          </div>
          <div>
            <dt>Last visit</dt>
            <dd>{p.last}</dd>
          </div>
        </dl>
      ) : null}
      {waiting && acts.arrived && acts.occupant ? (
        <p className="vs-note">
          Chair {a.chair} is busy: {acts.occupant.name} is still in.{' '}
          <button className="btn-text" onClick={acts.onFinishOccupant}>
            Finish that visit
          </button>
        </p>
      ) : null}
      <div className="vs-acts">
        {waiting && !acts.arrived ? (
          <button className="btn-solid" onClick={acts.onCheckIn}>
            <I.check /> Check in
          </button>
        ) : null}
        {waiting && acts.arrived ? (
          <button className="btn-solid" onClick={acts.onSeat} disabled={!!acts.occupant}>
            <I.arrowR size={13} /> {acts.occupant ? `Chair ${a.chair} busy` : `Seat in chair ${a.chair}`}
          </button>
        ) : null}
        {a.state === 'inclinic' ? (
          <button className="btn-solid" onClick={acts.onFinish}>
            <I.check /> Finish visit
          </button>
        ) : null}
        {a.state === 'finished' ? (
          <button className="btn-solid" onClick={acts.onInvoice}>
            <I.doc /> Open invoices
          </button>
        ) : null}
        {a.state === 'noshow' ? (
          <button className="btn-solid" onClick={acts.onWaitlist}>
            <I.sparkle /> Offer the slot
          </button>
        ) : null}
        {a.state === 'unconfirmed' && !acts.arrived && !acts.reminded ? (
          <button className="ghost" onClick={acts.onRemind}>
            <I.bell /> Send reminder
          </button>
        ) : null}
        {waiting && !acts.arrived && a.start < NOW ? (
          <button className="ghost" onClick={acts.onNoShow}>
            Mark no-show
          </button>
        ) : null}
        <button className="ghost" onClick={acts.onPatient}>
          <I.user /> Patient record
        </button>
      </div>
    </div>
  );
}

/* ---------------- Lumi: answers worked out from today's data ---------------- */
type Lumi = { lines: React.ReactNode[]; acts: { label: string; run: () => void }[]; help?: boolean };

/* ---------------- app ---------------- */
const SCREENS = [
  { id: 'dashboard', label: 'Dashboard', icon: <I.grid /> },
  { id: 'patients', label: 'Patients', icon: <I.users /> },
  { id: 'analytics', label: 'Analytics', icon: <I.bars /> },
  { id: 'finance', label: 'Finance', icon: <I.card /> },
  { id: 'pulse', label: 'Pulse', icon: <I.pulse /> },
];

const SUGGESTED = ["Who's next?", 'Any free slots?', "Who hasn't confirmed?", "What's overdue?"];
const first = (name: string) => name.split(' ')[0];
const joinNames = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

export default function App() {
  const params = new URLSearchParams(window.location.search);
  const [screen, setScreen] = useState(params.get('s') || 'dashboard');
  const [filter, setFilter] = useState('All');
  const [range, setRange] = useState<'Today' | 'Week' | 'Month'>('Today');
  const [toast, setToast] = useState('');
  const [voice, setVoice] = useState<'closed' | 'idle' | 'listening' | 'answer'>(params.get('voice') ? 'answer' : 'closed');
  const [question, setQuestion] = useState(params.get('q') || '');
  const [draft, setDraft] = useState('');
  const [overrides, setOverrides] = useState<Record<string, ApptState>>({});
  const [arrivedIds, setArrivedIds] = useState<string[]>(['a6']);
  const [remindedIds, setRemindedIds] = useState<string[]>([]);
  const [paySent, setPaySent] = useState(false);
  const [offerSent, setOfferSent] = useState(false);
  const [visitId, setVisitId] = useState<string | null>(params.get('visit'));
  const [undo, setUndo] = useState<null | { run: () => void; for: string }>(null);
  const [patientQuery, setPatientQuery] = useState('');
  const [theme, setThemeState] = useState<Theme>(() => (params.get('theme') as Theme) || (store.get('bd-theme') as Theme) || 'light');
  const [density, setDensityState] = useState<Density>(
    () => (params.get('density') as Density) || (store.get('bd-density') as Density) || 'comfortable',
  );
  const searchRef = useRef<HTMLInputElement>(null);
  const micRef = useRef<HTMLButtonElement>(null);
  const askRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const visitFrom = useRef<HTMLElement | null>(null);
  const delay = useRef(2200);
  const firstRender = useRef(true);
  const panelOpen = voice !== 'closed';

  const setTheme = (t: Theme) => {
    setThemeState(t);
    store.set('bd-theme', t);
  };
  const setDensity = (d: Density) => {
    setDensityState(d);
    store.set('bd-density', d);
  };
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && mq.matches);
      if (dark) document.documentElement.dataset.theme = 'dark';
      else delete document.documentElement.dataset.theme;
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [theme]);
  useEffect(() => {
    if (density === 'compact') document.documentElement.dataset.density = 'compact';
    else delete document.documentElement.dataset.density;
  }, [density]);

  useEffect(() => {
    const label = SCREENS.find((s) => s.id === screen)?.label ?? 'Dashboard';
    document.title = `${label} · Bdentist`;
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    setVisitId(null);
    mainRef.current?.focus();
  }, [screen]);

  const ask = (q: string, typed = false) => {
    setQuestion(q);
    delay.current = typed ? 450 : 2200;
    setVoice('listening');
  };
  const openPanel = () => {
    setQuestion('');
    setVoice('idle');
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = !!t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === 'Escape' && document.activeElement === searchRef.current) {
        searchRef.current?.blur();
      }
      if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setQuestion('');
        setVoice('idle');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (panelOpen) askRef.current?.focus();
  }, [panelOpen]);

  const closePanel = () => {
    setVoice('closed');
    setDraft('');
    micRef.current?.focus();
  };

  const onPanelKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closePanel();
      return;
    }
    if (e.key !== 'Tab' || !panelRef.current) return;
    const items = panelRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input, [tabindex]:not([tabindex="-1"])');
    if (!items.length) return;
    const firstEl = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === firstEl) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      firstEl.focus();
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
    const t = setTimeout(() => setVoice('answer'), delay.current);
    return () => clearTimeout(t);
  }, [voice, question]);

  const dayAppts = useMemo(() => appts.map((a) => (overrides[a.id] ? { ...a, state: overrides[a.id] } : a)), [overrides]);
  // the hero card shows the earliest visit that has not started: seat it, and the next one moves up
  const nextUp = dayAppts
    .filter((a) => a.state === 'expected' || a.state === 'unconfirmed')
    .sort((x, y) => x.start - y.start)[0];
  const nextArrived = !!nextUp && arrivedIds.includes(nextUp.id);
  const occupantOf = (chair: number, except?: string) => dayAppts.find((a) => a.chair === chair && a.state === 'inclinic' && a.id !== except);
  const nextOccupant = nextUp ? occupantOf(nextUp.chair, nextUp.id) : undefined;

  const notify = (text: string, revert?: () => void) => {
    setToast(text);
    setUndo(revert ? { run: revert, for: text } : null);
  };
  const changeState = (a: Appt, st: ApptState, msg: string) => {
    const prev = overrides[a.id];
    setOverrides((o) => ({ ...o, [a.id]: st }));
    notify(msg, () =>
      setOverrides((o) => {
        const rest = { ...o };
        if (prev) rest[a.id] = prev;
        else delete rest[a.id];
        return rest;
      }),
    );
  };
  const checkIn = (a: Appt) => {
    setArrivedIds((xs) => [...xs, a.id]);
    notify(`${a.name} checked in`, () => setArrivedIds((xs) => xs.filter((x) => x !== a.id)));
  };
  const seat = (a: Appt) => {
    const occ = occupantOf(a.chair, a.id);
    if (occ) {
      notify(`Chair ${a.chair} is busy: ${occ.name} is still in`);
      return;
    }
    changeState(a, 'inclinic', `${a.name} seated in chair ${a.chair} · Dr. ${doctorOf(a.chair)} notified`);
  };
  const finish = (a: Appt) => changeState(a, 'finished', `${a.name}'s visit finished · chair ${a.chair} is free`);
  const noShow = (a: Appt) => changeState(a, 'noshow', `${a.name} marked as a no-show`);
  const remind = (ids: string[]) => {
    const names = dayAppts.filter((a) => ids.includes(a.id)).map((a) => a.name);
    setRemindedIds((xs) => [...xs, ...ids]);
    notify(`Reminder sent to ${joinNames(names)}`, () => setRemindedIds((xs) => xs.filter((x) => !ids.includes(x))));
  };
  const sendPay = () => {
    setPaySent(true);
    notify('Payment links sent to 2 overdue invoices', () => setPaySent(false));
  };
  const fits = waitlist.filter((w) => !/morning/i.test(w.note));
  const sendOffer = () => {
    setOfferSent(true);
    notify(`16:30 offer sent to ${joinNames(fits.map((w) => first(w.name)))}`, () => setOfferSent(false));
  };

  const openVisit = (a: Appt, el: HTMLElement) => {
    if (visitId === a.id) {
      setVisitId(null);
      return;
    }
    visitFrom.current = el;
    setVisitId(a.id);
  };
  const closeVisit = () => {
    setVisitId(null);
    visitFrom.current?.focus();
  };
  const visit = dayAppts.find((a) => a.id === visitId);

  /* the facts the voice bar and Lumi work from */
  const late = dayAppts.filter((a) => a.late && a.state === 'inclinic');
  const unconfirmed = dayAppts.filter((a) => a.state === 'unconfirmed' && !arrivedIds.includes(a.id));
  const toRemind = unconfirmed.filter((a) => !remindedIds.includes(a.id));
  const overdue = invoices.filter((i) => i.status === 'Overdue');
  const upcomingSlots = openSlots.filter((s) => s.start > NOW).sort((x, y) => x.start - y.start);
  const nextSlot = upcomingSlots[0];
  const suggestions = [toRemind.length > 0, !paySent && overdue.length > 0, !offerSent].filter(Boolean).length;

  const lumi = (raw: string): Lumi => {
    const q = raw.toLowerCase();
    const lines: React.ReactNode[] = [];
    const acts: Lumi['acts'] = [];
    const add = (label: string, run: () => void) => {
      if (!acts.some((x) => x.label === label)) acts.push({ label, run });
    };
    const chairQ = q.match(/chair\s*([1-4])/);
    const all = /attention|summary|focus|suggest|today|what should|what now/.test(q);
    const want = {
      next: /next|who('?s| is) (up|coming)|lobby|waiting room/.test(q),
      late: all || /late|behind|delay|running/.test(q),
      slots: !chairQ && /free|open|slot|gap|empty|room for/.test(q),
      unconfirmed: all || /confirm|remind/.test(q),
      money: all || /overdue|invoice|pay|money|owe|balance|debt/.test(q),
      offer: all || /offer|waitlist|wait list/.test(q),
    };
    if (want.next) {
      if (nextUp) {
        lines.push(
          <>
            <b>{nextUp.name}</b> is next at <b>{hhmm(nextUp.start)}</b> in chair {nextUp.chair} with Dr. {doctorOf(nextUp.chair)},{' '}
            {nextArrived ? 'already in the lobby' : 'not checked in yet'}.
            {nextArrived && nextOccupant ? ` Chair ${nextUp.chair} is still busy with ${nextOccupant.name}.` : ''}
          </>,
        );
        if (!nextArrived) add(`Check in ${first(nextUp.name)}`, () => checkIn(nextUp));
        else if (!nextOccupant) add(`Seat ${first(nextUp.name)}`, () => seat(nextUp));
        else add(`Finish ${first(nextOccupant.name)}'s visit`, () => finish(nextOccupant));
      } else lines.push(<>Every patient today is seated or finished.</>);
    }
    if (chairQ) {
      const n = Number(chairQ[1]);
      const occ = occupantOf(n);
      const coming = dayAppts.filter((a) => a.chair === n && a.start > NOW && (a.state === 'expected' || a.state === 'unconfirmed'))[0];
      const gap = upcomingSlots.find((s) => s.chair === n);
      lines.push(
        <>
          {occ ? (
            <>
              Chair {n} is busy: <b>{occ.name}</b> is in for {occ.detail.toLowerCase()}.
            </>
          ) : (
            <>Chair {n} is free right now.</>
          )}
          {coming ? ` Next booked: ${coming.name} at ${hhmm(coming.start)}.` : ''}
          {gap ? (
            <>
              {' '}
              It has a {gap.label} opening at <b>{hhmm(gap.start)}</b>.
            </>
          ) : null}
        </>,
      );
      if (occ) add(`Finish ${first(occ.name)}'s visit`, () => finish(occ));
    }
    if (want.late) {
      if (late.length)
        lines.push(
          <>
            {late.map((a, i) => (
              <span key={a.id}>
                {i ? ' ' : ''}
                <b>{a.name}</b> started {a.late} minutes late in chair {a.chair}.
              </span>
            ))}
          </>,
        );
      else if (!all) lines.push(<>Nobody is running late right now.</>);
    }
    if (want.unconfirmed) {
      if (!unconfirmed.length) {
        if (!all) lines.push(<>Every visit left today is confirmed.</>);
      } else {
        lines.push(
          <>
            {unconfirmed.length === 1 ? 'One visit is' : `${unconfirmed.length} visits are`} not confirmed:{' '}
            {joinNames(unconfirmed.map((a) => `${a.name} at ${hhmm(a.start)}`))}.
            {toRemind.length < unconfirmed.length ? ' Reminders already went out to some of them.' : ''}
          </>,
        );
        if (toRemind.length)
          add(toRemind.length === 1 ? `Remind ${first(toRemind[0].name)}` : `Remind ${toRemind.length} patients`, () =>
            remind(toRemind.map((a) => a.id)),
          );
      }
    }
    if (want.money) {
      lines.push(
        <>
          {overdue.length === 2 ? 'Two' : overdue.length} invoices are overdue:{' '}
          {joinNames(overdue.map((i) => `${money(i.amount)} from ${i.patient}`))}.{paySent ? ' Payment links already went out.' : ''}
        </>,
      );
      if (!paySent) add('Send payment links', sendPay);
    }
    if (want.slots) {
      lines.push(
        upcomingSlots.length ? (
          <>
            Open slots left today: {joinNames(upcomingSlots.map((s) => `${hhmm(s.start)} in chair ${s.chair} (${s.label})`))}.
          </>
        ) : (
          <>There are no open slots left today.</>
        ),
      );
    }
    if (want.offer || want.slots) {
      lines.push(
        offerSent ? (
          <>The 16:30 offer in chair 3 went to {joinNames(fits.map((w) => w.name))}. Replies will show on the timeline.</>
        ) : (
          <>
            The free <b>16:30</b> in chair 3 suits <b>{joinNames(fits.map((w) => w.name))}</b> from the waitlist.{' '}
            {waitlist.filter((w) => !fits.includes(w)).map((w) => `${w.name} only takes mornings.`)} Nothing is sent yet.
          </>
        ),
      );
      if (!offerSent) add(`Send the 16:30 offer to ${fits.length}`, sendOffer);
    }
    if (!lines.length) {
      if (all) lines.push(<>Nothing needs you right now. Every visit is on time and confirmed, and payment links are out.</>);
      else
        return {
          lines: [<>I can tell you who is next, who is running late, which chairs and slots are free, who hasn&rsquo;t confirmed, and what is overdue.</>],
          acts: [],
          help: true,
        };
    }
    return { lines, acts: acts.slice(0, 3) };
  };
  const answer = voice === 'answer' ? lumi(question || 'What needs my attention?') : null;

  const visitActs: VisitActs | null = visit
    ? {
        arrived: arrivedIds.includes(visit.id),
        reminded: remindedIds.includes(visit.id),
        occupant: occupantOf(visit.chair, visit.id),
        onCheckIn: () => checkIn(visit),
        onSeat: () => seat(visit),
        onFinish: () => finish(visit),
        onNoShow: () => noShow(visit),
        onRemind: () => remind([visit.id]),
        onPatient: () => {
          setPatientQuery(visit.name);
          setScreen('patients');
        },
        onInvoice: () => setScreen('finance'),
        onWaitlist: () => setScreen('pulse'),
        onFinishOccupant: () => {
          const occ = occupantOf(visit.chair, visit.id);
          if (occ) finish(occ);
        },
        onClose: closeVisit,
      }
    : null;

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
            aria-label={toRemind.length ? `Send reminders to ${toRemind.length} unconfirmed patients` : 'Reminders sent'}
            onClick={() => (toRemind.length ? remind(toRemind.map((a) => a.id)) : notify('Every unconfirmed patient already has a reminder'))}
          >
            <I.bell />
            {toRemind.length ? <span className="dotbadge" aria-hidden="true" /> : null}
          </button>
          <DisplayMenu theme={theme} setTheme={setTheme} density={density} setDensity={setDensity} />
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
          occupant={nextOccupant}
          onCheckIn={() => nextUp && checkIn(nextUp)}
          onSeat={() => nextUp && seat(nextUp)}
          onFinish={finish}
          onVisit={openVisit}
          openVisit={visitId ?? undefined}
          offerSent={offerSent}
          paySent={paySent}
          filter={filter}
          setFilter={setFilter}
          range={range}
          setRange={setRange}
          onOffer={() => ask('Offer 16:30 to the waitlist', true)}
          onPay={sendPay}
          go={setScreen}
        />
      )}
      {screen === 'patients' && <PatientsScreen initialQuery={patientQuery} />}
      {screen === 'analytics' && <AnalyticsScreen />}
      {screen === 'finance' && <FinanceScreen />}
      {screen === 'pulse' && <PulseScreen onAsk={(q) => ask(q, true)} />}
      </main>

      {visit && visitActs && screen === 'dashboard' ? <VisitSheet a={visit} acts={visitActs} /> : null}

      {panelOpen ? (
        <div
          className="vpanel"
          role="dialog"
          aria-modal="true"
          aria-label="Lumi assistant"
          ref={panelRef}
          onKeyDown={onPanelKey}
        >
          <button className="vclose" onClick={closePanel} aria-label="Close the assistant">
            <I.x />
          </button>
          <div className="vhead">
            <span>Lumi</span>
            <span>{voice === 'listening' ? (delay.current > 1000 ? 'Listening' : 'Thinking') : voice === 'answer' ? 'Answer' : 'Ask me'}</span>
          </div>
          {question ? <div className="vq">&ldquo;{question}&rdquo;</div> : null}
          {voice === 'listening' ? (
            <div className="vb-wave big" aria-hidden="true">
              {Array.from({ length: 26 }).map((_, i) => (
                <i key={i} style={{ animationDelay: `${i * 0.05}s` }} />
              ))}
            </div>
          ) : voice === 'idle' ? (
            <>
              <div className="va">Ask about today&rsquo;s patients, chairs and payments. I answer from the live schedule.</div>
              <div className="vchips">
                {SUGGESTED.map((s) => (
                  <button key={s} className="vchip" onClick={() => ask(s, true)}>
                    {s}
                  </button>
                ))}
              </div>
            </>
          ) : answer ? (
            <>
              <div className="va" aria-live="polite">
                {answer.lines.map((l, i) => (
                  <p key={i}>{l}</p>
                ))}
              </div>
              <div className="vchips">
                {answer.acts.map((x) => (
                  <button
                    key={x.label}
                    className="vchip act"
                    onClick={() => {
                      x.run();
                      setVoice('listening');
                      delay.current = 300;
                    }}
                  >
                    {x.label}
                  </button>
                ))}
                {answer.help || !answer.acts.length
                  ? SUGGESTED.filter((s) => s.toLowerCase() !== question.toLowerCase()).slice(0, 3).map((s) => (
                      <button key={s} className="vchip" onClick={() => ask(s, true)}>
                        {s}
                      </button>
                    ))
                  : null}
              </div>
            </>
          ) : null}
          <form
            className="vask"
            onSubmit={(e) => {
              e.preventDefault();
              const q = draft.trim();
              if (!q) return;
              ask(q, true);
              setDraft('');
            }}
          >
            <input
              ref={askRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type a question, like who is next"
              aria-label="Ask Lumi a question"
            />
            <button type="submit" aria-label="Ask" disabled={!draft.trim()}>
              <I.send />
            </button>
          </form>
        </div>
      ) : null}

      <div className="voicebar">
        <button
          className="micbtn"
          ref={micRef}
          aria-label={panelOpen ? 'Close the assistant' : 'Ask Lumi by voice'}
          onClick={() => (panelOpen ? closePanel() : ask('Who is next, and is chair 4 free?'))}
        >
          <I.mic />
        </button>
        <span className="vb-wave" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, i) => (
            <i key={i} style={{ animationDelay: `${i * 0.07}s` }} />
          ))}
        </span>
        <button className="vb-txt" onClick={() => ask('Any free slots?', true)}>
          {nextSlot ? (
            <>
              Next open slot <b>{hhmm(nextSlot.start)}</b> &middot; chair {nextSlot.chair}, Dr. {doctorOf(nextSlot.chair)}
            </>
          ) : (
            <>No open slots left today</>
          )}
        </button>
        <button className={'vb-chip' + (suggestions ? '' : ' clear')} onClick={() => ask('What needs my attention?', true)}>
          {suggestions ? `${suggestions} suggestion${suggestions > 1 ? 's' : ''}` : 'All clear'}
        </button>
        <button className="micbtn" onClick={() => (panelOpen ? closePanel() : openPanel())} title="Type to Lumi (press /)" aria-label={panelOpen ? 'Close the assistant' : 'Type a question to Lumi'}>
          {panelOpen ? <I.x /> : <I.list />}
        </button>
      </div>

      {toast ? (
        <div className={'toast' + ((visit && screen === 'dashboard') || panelOpen ? ' top' : '')} role="status" aria-live="polite">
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
