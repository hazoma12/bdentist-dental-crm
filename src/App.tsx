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

/* production in thousands of hryvnia, one builder for the dashboard and Analytics charts.
   `on` is now (Thursday is today in the demo); points after it are booked, not done. */
type Range = 'Today' | 'Week' | 'Month';
type ColDatum = { label: string; value: number; on?: boolean; plan?: boolean };
const weekProduction = [42, 51, 47, 56, 61, 58, 64];
const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const WEEK_NOW = 3;
function productionSeries(range: Range): ColDatum[] {
  if (range === 'Today') return production.map((value, i) => ({ label: productionHours[i], value, on: i === productionNow, plan: i > productionNow }));
  if (range === 'Week') return weekProduction.map((value, i) => ({ label: weekDays[i], value, on: i === WEEK_NOW, plan: i > WEEK_NOW }));
  return monthProduction.map((m, i) => ({ label: m.label, value: m.value, on: i === monthProduction.length - 1 }));
}

function ProductionChart({ range }: { range: Range }) {
  const series = productionSeries(range);
  const max = Math.max(...series.map((m) => m.value));
  return (
    <div
      className="prod-chart"
      role="img"
      aria-label={`Production by ${range.toLowerCase()}, thousands of hryvnia: ${series
        .map((m) => `${m.label} ${Math.round(m.value)}${m.plan ? ' booked' : ''}`)
        .join(', ')}`}
    >
      {series.map((m) => (
        <div className="pcol" key={m.label}>
          <div className={'pstem' + (m.on ? ' on' : '') + (m.plan ? ' plan' : '')} style={{ height: Math.max(2, (m.value / max) * 84) }}>
            <span className="pdot" />
            {m.on ? <span className="ptip">{money(Math.round(m.value * 1000))}</span> : null}
          </div>
          <span className={'plab' + (m.on ? ' on' : '')}>{m.label}</span>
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

  const counts = useMemo(() => {
    const finished = appts.filter((a) => a.state === 'finished' || a.state === 'noshow').length;
    const inclinic = appts.filter((a) => a.state === 'inclinic').length;
    const expected = appts.filter((a) => a.state === 'expected' || a.state === 'unconfirmed').length;
    return { All: appts.length, Expected: expected, 'In clinic': inclinic, Finished: finished };
  }, [appts]);
  const busyChairs = new Set(appts.filter((a) => a.state === 'inclinic').map((a) => a.chair)).size;

  // the quick tabs above the card narrow the timeline to one job; tapping the same one again shows the whole day
  const [focus, setFocus] = useState<'' | 'waitlist' | 'recalls' | 'noshow'>('');
  const pick = (f: typeof focus) => setFocus(focus === f ? '' : f);
  const noShows = appts.filter((a) => a.state === 'noshow');
  const head = {
    '': { title: 'Patients today', sub: `${appts.length} appointments \u00b7 4 chairs \u00b7 3 doctors` },
    waitlist: { title: 'Open slots for the waitlist', sub: `${plural(waitlist.length, 'patient')} waiting \u00b7 ${plural(openSlots.length, 'open slot')} today` },
    recalls: { title: 'Open slots for recalls', sub: `${plural(recalls.length, 'patient')} due \u00b7 ${plural(openSlots.length, 'open slot')} today` },
    noshow: { title: 'No-shows today', sub: `${plural(noShows.length, 'patient')} missed a visit` },
  }[focus];

  const visible = (a: Appt) => {
    if (focus === 'noshow') return a.state === 'noshow';
    if (focus) return false;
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
      el.style.setProperty('--tl-x', el.scrollLeft + 'px'); // keeps the chair names pinned on the left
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
  // on a narrow screen the timeline scrolls: bring the first thing the quick tab kept into view
  useEffect(() => {
    const el = tlRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    const first = [...el.querySelectorAll<HTMLElement>('.tl-row .chip')].sort((x, y) => x.offsetLeft - y.offsetLeft)[0];
    el.scrollTo({ left: focus && first ? Math.max(0, first.offsetLeft - 24) : 0, behavior: 'smooth' });
  }, [focus]);

  const prod = finance.productionToday;
  const plan = finance.plan;
  const prodPct = Math.round((prod / plan) * 100);

  return (
    <section>
      <div className="sched-top">
        <div className="tab">
          Today&rsquo;s schedule <span className="badge">{appts.length}</span>
        </div>
        <div className="pills" role="group" aria-label="Show on the timeline">
          {(
            [
              ['waitlist', 'Waitlist', waitlist.length],
              ['recalls', 'Recalls', recalls.length],
              ['noshow', 'No-shows', noShows.length],
            ] as const
          ).map(([k, label, n]) => (
            <button key={k} className={'pill' + (focus === k ? ' on' : '')} aria-pressed={focus === k} onClick={() => pick(k)}>
              {label} <span className="n">{n}</span>
              {focus === k ? <span className="px" aria-hidden="true"><I.x size={11} /></span> : null}
            </button>
          ))}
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
              <div className="card-title">{head.title}</div>
              <div className="card-sub">{head.sub}</div>
            </div>
          </div>
          <div className="head-right">
            <div className="seg small" role="group" aria-label="Filter appointments">
              {(['All', 'Expected', 'In clinic', 'Finished'] as const).map((f) => (
                <button
                  key={f}
                  className={!focus && filter === f ? 'on' : ''}
                  aria-pressed={!focus && filter === f}
                  onClick={() => {
                    setFocus('');
                    setFilter(f);
                  }}
                >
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
          {focus ? (
            <div className="nextup plain side" aria-live="polite">
              <div>
                <div className="k">{focus === 'waitlist' ? 'Waiting for a slot' : focus === 'recalls' ? 'Due for a recall' : 'Missed today'}</div>
                <ul className="side-list">
                  {focus === 'waitlist'
                    ? waitlist.map((w) => (
                        <li key={w.name}>
                          <b>{w.name}</b>
                          <span>
                            {w.need} &middot; {w.note}
                          </span>
                        </li>
                      ))
                    : focus === 'recalls'
                      ? recalls.map((r) => (
                          <li key={r.name}>
                            <b>{r.name}</b>
                            <span className={/overdue/.test(r.due) ? 'overdue' : undefined}>
                              {r.due} &middot; last {r.last}
                            </span>
                          </li>
                        ))
                      : noShows.length
                        ? noShows.map((a) => (
                            <li key={a.id}>
                              <button onClick={(e) => onVisit(a, e.currentTarget)}>
                                <b>{a.name}</b>
                                <span>
                                  {hhmm(a.start)} &middot; Ch{a.chair} &middot; Dr. {doctorOf(a.chair)}
                                </span>
                              </button>
                            </li>
                          ))
                        : <li><span>No one missed a visit today.</span></li>}
                </ul>
              </div>
              {focus === 'waitlist' ? (
                <button className="btn-seat" onClick={onOffer}>
                  {offerSent ? 'Offer sent' : offer.label} <span aria-hidden="true">{offerSent ? <I.check size={13} /> : <I.arrowR size={13} />}</span>
                </button>
              ) : focus === 'recalls' ? (
                <button className="btn-seat" onClick={() => go('pulse')}>
                  Open recalls <span aria-hidden="true"><I.arrowR size={13} /></span>
                </button>
              ) : null}
            </div>
          ) : (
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
          )}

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
                      .filter((s) => s.chair === ch && focus !== 'noshow')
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
                    {ch === offer.chair && (focus === '' || focus === 'waitlist') ? (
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
            {range !== 'Month' ? <> &middot; dashed = booked</> : null}
          </div>
          <ProductionChart range={range} />
        </div>

        <ChairUtilCard />

        <KpiCard go={go} />
      </div>

      <FinSnapshot paySent={paySent} onPay={onPay} go={go} />
    </section>
  );
}

/* ---------------- shared cards: the dashboard's components, used on every screen ---------------- */
const CHAIR_TARGET = 75;
function ChairUtilCard({ id }: { id?: string }) {
  return (
    <div className="card card-pad" id={id}>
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
        {chairs.map((c) => {
          const low = c.pct < CHAIR_TARGET;
          return (
            <div className={'chaircol' + (low ? ' low' : '')} key={c.n}>
              <div className="cn">Ch{c.n}</div>
              <div className="cv">
                {c.pct}%{low ? <span className="status warn sm">below</span> : null}
              </div>
              <div className="cd">{c.note}</div>
              <div className="bars" aria-hidden="true">
                <div className={'fill' + (low ? ' low' : '')} style={{ width: `${c.pct}%` }} />
                <b className="target-tick" style={{ left: `${CHAIR_TARGET}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function KpiCard({ go, id }: { go: (screen: string) => void; id?: string }) {
  return (
    <div className="card card-pad kpi-card" id={id}>
      <div className="chead">
        <div>
          <div className="t">Clinical KPIs</div>
          <div className="s">This month vs target</div>
        </div>
        <button className="ic" aria-label="Clinical KPI details">
          <I.pulse size={14} />
        </button>
      </div>
      {/* one meter per KPI, each against its own target: easier to read than a radar, and the
          "below" word means the state never rests on colour alone */}
      <ul className="kpi-list">
        {kpis.map((k) => {
          const below = k.value < k.target;
          return (
            <li key={k.label} className={below ? 'low' : undefined}>
              <span className="kl">
                {k.label}
                {below ? <span className="status warn sm">below</span> : null}
              </span>
              <span className="kv">
                {k.value}%<small> / {k.target}%</small>
              </span>
              <span className="kb" aria-hidden="true">
                <i style={{ width: `${k.value}%` }} />
                <b className="target-tick" style={{ left: `${k.target}%` }} />
              </span>
            </li>
          );
        })}
      </ul>
      <div className="kpi-note">
        {kpis.filter((k) => k.value < k.target).length} of {kpis.length} below target &middot; the tick on each bar is its target
      </div>
      <button className="recall-btn" onClick={() => go('pulse')}>
        <span>Recall {recalls.length} patients</span>
        <span className="go">
          <I.arrowR size={12} />
        </span>
      </button>
    </div>
  );
}

function FinSnapshot({ paySent, onPay, go, onFinance }: { paySent: boolean; onPay: () => void; go: (screen: string) => void; onFinance?: boolean }) {
  const payAct = useAction(onPay);
  return (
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
        {onFinance ? null : (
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
            <button className="iconbtn on-card" aria-label="Open finance" onClick={() => go('finance')}>
              <I.arrowUR />
            </button>
          </div>
        )}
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
  );
}

/* ---------------- the dashboard's building blocks, shared by every screen ---------------- */
function Av({ name }: { name: string }) {
  const ini = name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('');
  const tone = [...name].reduce((s, c) => s + c.charCodeAt(0), 0) % 3;
  return (
    <i className={`av t${tone}`} aria-hidden="true">
      {ini}
    </i>
  );
}

type TopPill = { label: string; n?: number | string; on?: boolean; onClick: () => void };
/* the tab that joins the main card, the quick pills beside it, and live facts on the right */
function ScreenTop({ title, count, pills, children }: { title: string; count?: number | string; pills: TopPill[]; children?: React.ReactNode }) {
  return (
    <div className="sched-top">
      <h2 className="tab">
        {title}
        {count !== undefined ? <span className="badge">{count}</span> : null}
      </h2>
      <div className="pills">
        {pills.map((p) => (
          <button key={p.label} className={'pill' + (p.on ? ' on' : '')} aria-pressed={p.on === undefined ? undefined : p.on} onClick={p.onClick}>
            {p.label}
            {p.n !== undefined ? <span className="n">{p.n}</span> : null}
          </button>
        ))}
      </div>
      <div className="spacer" />
      {children ? <div className="shift">{children}</div> : null}
    </div>
  );
}

function CardHead({ icon, title, sub, children }: { icon: React.ReactNode; title: string; sub: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="card-head">
      <div className="head-left">
        <span className="title-ic">{icon}</span>
        <div>
          <div className="card-title">{title}</div>
          <div className="card-sub">{sub}</div>
        </div>
      </div>
      {children ? <div className="head-right">{children}</div> : null}
    </div>
  );
}

function SegFilter<T extends string>({
  label,
  opts,
  value,
  onChange,
  counts,
}: {
  label: string;
  opts: readonly T[];
  value: T;
  onChange: (v: T) => void;
  counts?: Record<T, number>;
}) {
  return (
    <div className="seg small" role="group" aria-label={label}>
      {opts.map((o) => (
        <button key={o} className={value === o ? 'on' : ''} aria-pressed={value === o} onClick={() => onChange(o)}>
          {o}
          {counts ? <span className="n">{counts[o]}</span> : null}
        </button>
      ))}
    </div>
  );
}

/* the peri feature card from the dashboard: one thing to act on, with its action */
function Hero({
  k,
  title,
  children,
  acts,
  pinned,
  done,
  plain,
  heroRef,
}: {
  k: string;
  title: string;
  children?: React.ReactNode;
  acts?: React.ReactNode;
  pinned?: boolean;
  done?: boolean;
  plain?: boolean;
  heroRef?: React.Ref<HTMLDivElement>;
}) {
  return (
    <div ref={heroRef} className={'nextup' + (done ? ' done' : '') + (pinned ? ' pinned' : '') + (plain ? ' plain' : '')} aria-live="polite">
      <div>
        <div className="k">{k}</div>
        <h3>{title}</h3>
        {children}
      </div>
      {acts ? <div className="hero-acts">{acts}</div> : null}
    </div>
  );
}

function GoBtn({ label, onClick, disabled }: { label: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button className="recall-btn" onClick={onClick} disabled={disabled}>
      <span>{label}</span>
      {disabled ? null : (
        <span className="go" aria-hidden="true">
          <I.arrowR size={12} />
        </span>
      )}
    </button>
  );
}

/* "what needs you" tiles: one fact, why it matters, and the button that deals with it */
type InsTone = 'warn' | 'peri' | 'ok' | 'grey';
type Insight = {
  id: string;
  tone: InsTone;
  k: string;
  t: React.ReactNode;
  s: React.ReactNode;
  act?: { label: string; run: (el: HTMLElement) => void; done?: boolean; doneLabel?: string };
};
function Insights({ title, sub, items }: { title: string; sub: React.ReactNode; items: Insight[] }) {
  if (!items.length) return null;
  return (
    <section className="card card-pad insights" aria-label={title}>
      <div className="chead">
        <div>
          <div className="t">{title}</div>
          <div className="s">{sub}</div>
        </div>
        <span className="ic" aria-hidden="true">
          <I.sparkle size={13} />
        </span>
      </div>
      <ul className="ins-grid" data-n={items.length}>
        {items.map((x) => (
          <li key={x.id} className={'ins ins-' + x.tone + (x.act?.done ? ' done' : '')}>
            <div className="ins-k">
              <span className="dot" aria-hidden="true" />
              {x.k}
            </div>
            <div className="ins-t">{x.t}</div>
            <div className="ins-s">{x.s}</div>
            {x.act ? (
              <button className="ghost sm ins-act" onClick={(e) => x.act!.run(e.currentTarget)} disabled={x.act.done}>
                {x.act.done ? (
                  <>
                    <I.check size={12} /> {x.act.doneLabel ?? 'Done'}
                  </>
                ) : (
                  <>
                    {x.act.label} <I.arrowR size={12} />
                  </>
                )}
              </button>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

// the demo's today is Thu 29 Oct; turns "28 Oct" into "1 day overdue" and "02 Nov" into "in 4 days"
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const daysFromToday = (due: string) => {
  const [d, m] = due.split(' ');
  const mi = MONTHS.indexOf(m);
  if (mi < 0) return null;
  return Math.round((Date.UTC(2026, mi, Number(d)) - Date.UTC(2026, 9, 29)) / 864e5);
};
const relDue = (due: string) => {
  const n = daysFromToday(due);
  if (n === null) return '';
  if (n === 0) return 'due today';
  if (n < 0) return `${-n} day${n === -1 ? '' : 's'} overdue`;
  return `in ${n} day${n === 1 ? '' : 's'}`;
};
const plural = (n: number, one: string, many = one + 's') => `${n} ${n === 1 ? one : many}`;

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
const STATUS_TONE: Record<string, string> = {
  'In clinic': 'peri',
  'In lobby': 'ok',
  'No-show': 'warn',
  Unconfirmed: 'wait',
  'Reminder sent': 'wait',
};
type Group = 'All' | 'Expected' | 'In clinic' | 'Finished';
const groupOf = (a: Appt): Group => (a.state === 'inclinic' ? 'In clinic' : a.state === 'finished' || a.state === 'noshow' ? 'Finished' : 'Expected');

/* ---------------- patients ---------------- */
function PatientsScreen({
  initialQuery = '',
  dayAppts,
  nextUpId,
  actsFor,
  onOpenVisit,
  openVisit,
  paySent,
  onPay,
  go,
  onAsk,
  onRemind,
}: {
  initialQuery?: string;
  dayAppts: Appt[];
  nextUpId?: string;
  actsFor: (a: Appt) => VisitActs;
  onOpenVisit: (a: Appt, el: HTMLElement) => void;
  openVisit?: string;
  paySent: boolean;
  onPay: () => void;
  go: (screen: string) => void;
  onAsk: (q: string) => void;
  onRemind: (ids: string[]) => void;
}) {
  const [q, setQ] = useState(initialQuery);
  useEffect(() => setQ(initialQuery), [initialQuery]);
  const [group, setGroup] = useState<Group>('All');
  const [only, setOnly] = useState<'' | 'balance' | 'unconfirmed'>('');
  const [sel, setSel] = useState<string | null>(null);

  // each record carries today's live visit, so check-ins and seating show here too
  const recs = patients.map((p) => {
    const a = dayAppts.find((x) => x.name === p.name);
    const acts = a ? actsFor(a) : undefined;
    const status = !a
      ? p.status
      : a.state === 'inclinic'
        ? 'In clinic'
        : a.state === 'finished'
          ? 'Finished'
          : a.state === 'noshow'
            ? 'No-show'
            : acts!.arrived
              ? 'In lobby'
              : a.state === 'unconfirmed'
                ? acts!.reminded
                  ? 'Reminder sent'
                  : 'Unconfirmed'
                : 'Expected';
    return { ...p, a, acts, status };
  });
  const counts = { All: recs.length, Expected: 0, 'In clinic': 0, Finished: 0 } as Record<Group, number>;
  recs.forEach((r) => r.a && counts[groupOf(r.a)]++);
  const owing = recs.filter((r) => r.balance > 0);
  const unconf = recs.filter((r) => r.status === 'Unconfirmed' || r.status === 'Reminder sent');
  const rows = recs.filter(
    (r) =>
      (r.name + r.treatment + r.status).toLowerCase().includes(q.toLowerCase()) &&
      (group === 'All' || (r.a && groupOf(r.a) === group)) &&
      (only !== 'balance' || r.balance > 0) &&
      (only !== 'unconfirmed' || unconf.includes(r)),
  );
  const picked = recs.find((r) => r.id === sel) ?? recs.find((r) => r.a?.id === nextUpId);
  const seen = dayAppts.filter((a) => a.state === 'finished').length;
  const inChair = dayAppts.filter((a) => a.state === 'inclinic').length;
  const toCome = dayAppts.filter((a) => a.state === 'expected' || a.state === 'unconfirmed').length;
  const overdue = invoices.filter((i) => i.status === 'Overdue');
  const heroRef = useRef<HTMLDivElement>(null);

  // what the front desk should act on today, worked out from the live schedule and the open invoices
  const unpaid = invoices.filter((i) => i.status !== 'Paid');
  const owesOf = (name: string) => unpaid.filter((i) => i.patient === name).reduce((s, i) => s + i.amount, 0);
  const overdueOf = (name: string) => invoices.find((i) => i.patient === name && i.status === 'Overdue');
  const collectNow = recs.filter((r) => r.a?.state === 'inclinic' && owesOf(r.name) > 0);
  const collectSum = collectNow.reduce((s, r) => s + owesOf(r.name), 0);
  const lateDebt = collectNow.map((r) => overdueOf(r.name)).filter(Boolean) as typeof invoices;
  const toConfirm = recs.filter((r) => r.a?.state === 'unconfirmed' && !r.acts?.arrived);
  const toRemindR = toConfirm.filter((r) => !r.acts?.reminded);
  const confirmHours = toConfirm.reduce((s, r) => s + (r.a?.dur ?? 0), 0);
  const confirmDebt = toConfirm.filter((r) => owesOf(r.name) > 0);
  const missed = recs.filter((r) => r.a?.state === 'noshow');
  const firstTimers = recs.filter((r) => r.last === 'first visit' && r.a && (r.a.state === 'expected' || r.a.state === 'unconfirmed'));
  const freeLater = openSlots.filter((s) => s.start > NOW).map((s) => hhmm(s.start));
  const inBalanceView = group === 'In clinic' && only === 'balance';
  const insights: Insight[] = [];
  if (collectNow.length)
    insights.push({
      id: 'collect',
      tone: 'warn',
      k: 'Collect before they leave',
      t: (
        <>
          {money(collectSum)} from {joinNames(collectNow.map((r) => first(r.name)))}
        </>
      ),
      s: (
        <>
          {collectNow.length === 1 ? 'In the chair now.' : 'Both are in the chair now.'}{' '}
          {lateDebt.length ? `${first(lateDebt[0].patient)}'s ${money(lateDebt[0].amount)} was due on ${lateDebt[0].due}.` : ''}
        </>
      ),
      act: {
        label: inBalanceView ? 'Show everyone' : 'Show them',
        run: () => {
          setGroup(inBalanceView ? 'All' : 'In clinic');
          setOnly(inBalanceView ? '' : 'balance');
          setQ('');
        },
      },
    });
  if (toConfirm.length)
    insights.push({
      id: 'confirm',
      tone: toRemindR.length ? 'warn' : 'peri',
      k: 'Not confirmed yet',
      t: joinNames(toConfirm.map((r) => `${first(r.name)} ${hhmm(r.a!.start)}`)),
      s: (
        <>
          {plural(Math.round(confirmHours), 'hour')} of chair time depend on {toConfirm.length === 1 ? 'this visit' : 'these visits'}.
          {confirmDebt.length ? ` ${first(confirmDebt[0].name)} also owes ${money(owesOf(confirmDebt[0].name))}.` : ''}
        </>
      ),
      act: {
        label: toRemindR.length === 1 ? 'Send a reminder' : 'Send reminders',
        run: () => onRemind(toRemindR.map((r) => r.a!.id)),
        done: !toRemindR.length,
        doneLabel: 'Reminders sent',
      },
    });
  if (missed.length)
    insights.push({
      id: 'missed',
      tone: 'peri',
      k: 'Missed today',
      t: (
        <>
          {missed[0].name} didn&rsquo;t come at {hhmm(missed[0].a!.start)}
        </>
      ),
      s: (
        <>
          {missed[0].treatment}.{freeLater.length ? ` Free slots later today: ${joinNames(freeLater)}.` : ''}
        </>
      ),
      act: { label: 'Find a slot', run: () => onAsk('Any free slots?') },
    });
  if (firstTimers.length)
    insights.push({
      id: 'first',
      tone: 'ok',
      k: 'First visit',
      t: (
        <>
          {firstTimers[0].name} at {hhmm(firstTimers[0].a!.start)}
        </>
      ),
      s: (
        <>
          {firstTimers[0].treatment} with Dr. {doctorOf(firstTimers[0].a!.chair)}. No history on file yet.
        </>
      ),
      act: { label: 'Visit card', run: (el) => onOpenVisit(firstTimers[0].a!, el) },
    });
  const flagOf = (r: (typeof recs)[number]): [string, string] | null =>
    r.a?.state === 'inclinic' && owesOf(r.name) > 0
      ? ['warn', `Collect ${money(owesOf(r.name))}`]
      : r.last === 'first visit'
        ? ['ok', 'First visit']
        : r.a?.state === 'noshow'
          ? ['peri', 'Rebook']
          : null;

  // on narrow screens the hero sits above the list, so bring it into view when a row is picked
  const pick = (id: string) => {
    setSel(id);
    if (window.innerWidth < 1100) requestAnimationFrame(() => heroRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
  };

  const heroActs = (r: (typeof recs)[number]) => {
    const a = r.a;
    const acts = r.acts;
    if (!a || !acts) return null;
    const waiting = a.state === 'expected' || a.state === 'unconfirmed';
    const main =
      waiting && !acts.arrived ? (
        <button className="btn-seat" onClick={acts.onCheckIn}>
          Check in <I.check size={13} />
        </button>
      ) : waiting ? (
        <button className="btn-seat" onClick={acts.onSeat} disabled={!!acts.occupant}>
          {acts.occupant ? `Chair ${a.chair} busy` : `Seat in chair ${a.chair}`} {acts.occupant ? null : <I.arrowR size={13} />}
        </button>
      ) : a.state === 'inclinic' ? (
        <button className="btn-seat" onClick={acts.onFinish}>
          Finish visit <I.check size={13} />
        </button>
      ) : a.state === 'finished' ? (
        <button className="btn-seat" onClick={acts.onInvoice}>
          Open invoices <I.arrowR size={13} />
        </button>
      ) : (
        <button className="btn-seat" onClick={acts.onWaitlist}>
          Offer the slot <I.arrowR size={13} />
        </button>
      );
    return (
      <>
        {main}
        {a.state === 'unconfirmed' && !acts.arrived && !acts.reminded ? (
          <button className="btn-text" onClick={acts.onRemind}>
            Send reminder
          </button>
        ) : null}
        <button className="btn-text" aria-expanded={openVisit === a.id} aria-haspopup="dialog" onClick={(e) => onOpenVisit(a, e.currentTarget)}>
          Visit card
        </button>
      </>
    );
  };

  return (
    <section className="screen">
      <ScreenTop
        title="Patients"
        count={recs.length}
        pills={[
          { label: 'Open balance', n: owing.length, on: only === 'balance', onClick: () => setOnly(only === 'balance' ? '' : 'balance') },
          { label: 'Unconfirmed', n: unconf.length, on: only === 'unconfirmed', onClick: () => setOnly(only === 'unconfirmed' ? '' : 'unconfirmed') },
          { label: 'Recalls', n: recalls.length, onClick: () => go('pulse') },
        ]}
      >
        <div className="chairspill">
          <span className="dot" />
          {inChair} in the chair <span className="n">&middot; {toCome} still to come</span>
        </div>
      </ScreenTop>

      <Insights
        title="What needs you today"
        sub={<>{plural(insights.filter((x) => !x.act?.done).length, 'thing')} to act on &middot; from today&rsquo;s schedule and invoices</>}
        items={insights}
      />

      <div className="card patients">
        <CardHead icon={<I.users size={17} />} title="Patient records" sub={<>{recs.length} active records &middot; {owing.length} with an open balance</>}>
          <div className="search inline">
            <I.search />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search patients" aria-label="Search patients" type="search" />
          </div>
          <SegFilter label="Filter patients by today's visit" opts={['All', 'Expected', 'In clinic', 'Finished'] as const} value={group} onChange={setGroup} counts={counts} />
        </CardHead>

        <div className="patients-body">
          {picked ? (
            <Hero
              heroRef={heroRef}
              pinned
              k={`${sel ? 'Selected' : 'Next up'}${picked.a ? ` · ${hhmm(picked.a.start)} · Ch${picked.a.chair}` : ''}`}
              title={picked.name}
              acts={heroActs(picked)}
            >
              <p>
                {picked.treatment} &middot; {picked.status}
              </p>
              <p className="dim">
                {picked.phone} &middot; {picked.balance ? `owes ${money(picked.balance)}` : 'paid up'}
              </p>
              {picked.a ? <p className="dim">Dr. {doctorOf(picked.a.chair)}</p> : null}
            </Hero>
          ) : null}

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
                        <p className="empty-t">{q ? <>No patients match &ldquo;{q}&rdquo;</> : 'No patients in this view'}</p>
                        <p className="empty-s">Try a name, a treatment or a status.</p>
                        <button
                          className="ghost"
                          onClick={() => {
                            setQ('');
                            setGroup('All');
                            setOnly('');
                          }}
                        >
                          Show everyone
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
                    aria-pressed={picked?.id === p.id}
                    onClick={() => pick(p.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        pick(p.id);
                      }
                    }}
                  >
                    <td>
                      <div className="who">
                        <Av name={p.name} />
                        <div>
                          <div className="nm">
                            {p.name}
                            {flagOf(p) ? <span className={'flag ' + flagOf(p)![0]}>{flagOf(p)![1]}</span> : null}
                          </div>
                          <div className="sub phone">{p.phone}</div>
                        </div>
                      </div>
                    </td>
                    <td>{p.treatment}</td>
                    <td className="sub" data-label="Last visit">
                      {p.last}
                    </td>
                    <td data-label="Next">{p.next}</td>
                    <td className="num cell-end2">{p.balance ? money(p.balance) : '—'}</td>
                    <td className="cell-end">
                      <span className={'status ' + (STATUS_TONE[p.status] ?? 'grey')}>{p.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="grid3 even">
        <div className="card card-pad">
          <div className="chead">
            <div>
              <div className="t">Visits today</div>
              <div className="s">{dayAppts.length} booked &middot; 4 chairs</div>
            </div>
            <button className="ic" aria-label="Open today's schedule" onClick={() => go('dashboard')}>
              <I.calendar size={14} />
            </button>
          </div>
          <div className="big">
            {seen}
            <small> of {dayAppts.length}</small>
          </div>
          <div className="small-note">
            finished &middot; {inChair} in the chair &middot; {toCome} still to come
          </div>
          <GoBtn label="Open today's schedule" onClick={() => go('dashboard')} />
        </div>

        <div className="card card-pad">
          <div className="chead">
            <div>
              <div className="t">Open balances</div>
              <div className="s">
                {owing.length} patients &middot; {overdue.length} invoices overdue
              </div>
            </div>
            <button className="ic" aria-label="Open finance" onClick={() => go('finance')}>
              <I.card size={14} />
            </button>
          </div>
          <div className="big">{money(owing.reduce((s, r) => s + r.balance, 0))}</div>
          <div className="small-note">{money(overdue.reduce((s, i) => s + i.amount, 0))} of it is overdue</div>
          <GoBtn
            label={paySent ? `Payment links sent to ${overdue.length}` : `Send payment links to ${overdue.length} overdue`}
            onClick={onPay}
            disabled={paySent}
          />
        </div>

        <div className="card card-pad">
          <div className="chead">
            <div>
              <div className="t">Recalls due</div>
              <div className="s">{recalls.filter((r) => /overdue/.test(r.due)).length} overdue</div>
            </div>
            <button className="ic" aria-label="Open recalls" onClick={() => go('pulse')}>
              <I.bell size={14} />
            </button>
          </div>
          <div className="big">{recalls.length}</div>
          <div className="small-note">{recalls.map((r) => first(r.name)).join(', ')}</div>
          <GoBtn label={`Recall ${recalls.length} patients`} onClick={() => go('pulse')} />
        </div>
      </div>
    </section>
  );
}

/* a column chart that follows the dataviz rules: bars start at zero, thin marks with a 4px data end,
   hairline grid with clean ticks, labels only on the current and the peak column, every value in a
   hover/focus tooltip, booked hours in a quieter step with a legend, and a table view as its twin */
const niceStep = (raw: number) => {
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  return ([1, 2, 2.5, 5, 10].map((m) => m * p).find((x) => x >= raw) ?? 10 * p);
};
function ColChart({ title, axis, series, fmt, table }: { title: string; axis: string; series: ColDatum[]; fmt: (v: number) => string; table: boolean }) {
  const max = Math.max(0, ...series.map((m) => m.value));
  const step = max > 0 ? niceStep(max / 3) : 1;
  const top = Math.ceil(max / step) * step;
  const ticks = Array.from({ length: Math.round(top / step) + 1 }, (_, i) => +(i * step).toFixed(2));
  const peak = series.findIndex((m) => m.value === max);
  // one tab stop for the whole chart; arrow keys move between columns
  const [cur, setCur] = useState(() => Math.max(0, series.findIndex((m) => m.on)));
  const colsRef = useRef<HTMLDivElement>(null);
  const move = (e: React.KeyboardEvent) => {
    const next = { ArrowRight: cur + 1, ArrowLeft: cur - 1, Home: 0, End: series.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const i = Math.min(series.length - 1, Math.max(0, next));
    setCur(i);
    (colsRef.current?.children[i] as HTMLElement | undefined)?.focus();
  };
  const hasPlan = series.some((m) => m.plan);
  // values are thousands of hryvnia
  const tickLabel = (t: number) => (t === 0 ? '0' : t >= 1000 ? `₴${+(t / 1000).toFixed(2)}M` : `₴${t}K`);
  if (table)
    return (
      <div className="tablewrap charttable">
        <table className="table">
          <caption className="sr-only">{title}</caption>
          <thead>
            <tr>
              <th scope="col">{axis}</th>
              <th scope="col" className="num">
                Production
              </th>
              {hasPlan ? <th scope="col">State</th> : null}
            </tr>
          </thead>
          <tbody>
            {series.map((m) => (
              <tr key={m.label} className={m.on ? 'on' : undefined}>
                <td>{m.label}</td>
                <td className="num">{fmt(m.value)}</td>
                {hasPlan ? <td className="sub">{m.plan ? 'Booked' : m.on ? 'Now' : 'Done'}</td> : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  return (
    <div className="vchart" role="group" aria-label={`${title}, ${series.length} values, use the arrow keys to move between them`}>
      <div className="vplot">
        {ticks.map((t) => (
          <div className="gl" key={t} style={{ bottom: `${(t / top) * 100}%` }} aria-hidden="true">
            <span>{tickLabel(t)}</span>
          </div>
        ))}
        <div className="vcols" ref={colsRef} onKeyDown={move}>
          {series.map((m, i) => {
            const text = `${m.label} · ${fmt(m.value)}${m.plan ? ' · booked' : ''}`;
            return (
              <div
                key={m.label}
                className={'vcol' + (m.on ? ' on' : '') + (m.plan ? ' plan' : '')}
                tabIndex={i === cur ? 0 : -1}
                onFocus={() => setCur(i)}
                role="img"
                aria-label={text}
              >
                <div className="vbar" style={{ height: `${(m.value / top) * 100}%` }} data-tip={text}>
                  {m.on || i === peak ? <span className="vv">{fmt(m.value)}</span> : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="vx" aria-hidden="true">
        {series.map((m) => (
          <span key={m.label} className={m.on ? 'on' : undefined}>
            {m.label}
          </span>
        ))}
      </div>
      {hasPlan ? (
        <div className="finlegend vlegend" aria-hidden="true">
          <span>
            <i className="sw done" /> Done
          </span>
          <span>
            <i className="sw now" /> Now
          </span>
          <span>
            <i className="sw plan" /> Booked
          </span>
        </div>
      ) : null}
    </div>
  );
}

/* ---------------- analytics ---------------- */
function AnalyticsScreen({
  go,
  onAsk,
  recallSent,
  onRecall,
}: {
  go: (screen: string) => void;
  onAsk: (q: string) => void;
  recallSent: boolean;
  onRecall: () => void;
}) {
  const [range, setRange] = useState<'Today' | 'Week' | 'Month'>('Month');
  const [asTable, setAsTable] = useState(false);
  // one chart, three ranges: hourly today, daily this week, monthly this half-year (thousands of hryvnia)
  const series = productionSeries(range);
  // the hero speaks only of what has happened: booked hours and days are left out
  const done = series.filter((m) => !m.plan);
  const max = Math.max(...done.map((m) => m.value));
  const top = done.find((m) => m.value === max)!;
  const k = (v: number) => money(Math.round(v * 1000));
  const titles = { Today: 'Production by hour', Week: 'Production by day', Month: 'Production by month' };
  const axis = { Today: 'Hour', Week: 'Day', Month: 'Month' };
  const low = kpis.filter((x) => x.value < x.target);

  // the few readings that should change what the clinic does next
  const gaps = [...low].sort((a, b) => b.target - b.value - (a.target - a.value));
  const recallKpi = kpis.find((x) => x.label === 'Recall');
  const overdueRecalls = recalls.filter((r) => /overdue/.test(r.due));
  const emptiest = [...chairs].sort((a, b) => a.pct - b.pct)[0];
  const emptyGap = openSlots.find((o) => o.chair === emptiest.n && o.start > NOW);
  const lastM = monthProduction[monthProduction.length - 1];
  const prevM = monthProduction[monthProduction.length - 2];
  const growth = Math.round(((lastM.value - prevM.value) / prevM.value) * 100);
  const isBest = monthProduction.every((m) => m.value <= lastM.value);
  const insights: Insight[] = [];
  if (gaps[0])
    insights.push({
      id: 'gap',
      tone: 'warn',
      k: 'Biggest gap',
      t: `${gaps[0].label} ${gaps[0].value}% vs ${gaps[0].target}% target`,
      s: (
        <>
          {gaps[0].target - gaps[0].value} points short.
          {gaps[1] && gaps[1] !== recallKpi ? ` ${gaps[1].label} is next, ${gaps[1].target - gaps[1].value} points under ${gaps[1].target}%.` : ''}
        </>
      ),
      act: { label: 'See all KPIs', run: () => scrollTo('an-kpis') },
    });
  if (recallKpi && recallKpi.value < recallKpi.target)
    insights.push({
      id: 'recall',
      tone: 'peri',
      k: 'Close to target',
      t: `Recall ${recallKpi.value}% vs ${recallKpi.target}%`,
      s: (
        <>
          {plural(recalls.length, 'patient')} are due for a recall, {overdueRecalls.length} of them overdue.
        </>
      ),
      act: { label: `Recall ${recalls.length} patients`, run: onRecall, done: recallSent, doneLabel: 'Recalls sent' },
    });
  insights.push({
    id: 'chair',
    tone: 'grey',
    k: 'Least used chair',
    t: `Chair ${emptiest.n} at ${emptiest.pct}%`,
    s: (
      <>
        {emptiest.note.startsWith('free') ? `Free from ${emptiest.note.split('\u2192')[1]} today.` : emptiest.note}
        {emptyGap ? ` It has a ${emptyGap.label} gap at ${hhmm(emptyGap.start)}.` : ''}
      </>
    ),
    act: { label: 'Fill the gap', run: () => onAsk('Any free slots?') },
  });
  insights.push({
    id: 'trend',
    tone: 'ok',
    k: 'Trend',
    t: isBest ? `${lastM.label === 'Oct' ? 'October' : lastM.label} is the best of ${monthProduction.length} months` : `${lastM.label}: ${k(lastM.value)}`,
    s: (
      <>
        {k(lastM.value)}, {growth >= 0 ? '+' : ''}
        {growth}% on {prevM.label === 'Sep' ? 'September' : prevM.label}. {treatmentMix[0].label} is {treatmentMix[0].value}% of visits.
      </>
    ),
    act: { label: 'Open finance', run: () => go('finance') },
  });

  const hero =
    range === 'Today'
      ? { k: 'Today · 09:00 to 18:00', t: money(finance.productionToday), p: `${Math.round((finance.productionToday / finance.plan) * 100)}% of the ${money(finance.plan)} plan`, d: `Busiest hour ${top.label}:00 · ${k(max)}` }
      : range === 'Week'
        ? { k: 'This week so far', t: k(done.reduce((s, m) => s + m.value, 0)), p: `Best day ${top.label} · ${k(max)}`, d: `Mon to ${done[done.length - 1].label} done, the rest booked` }
        : { k: 'October', t: k(series[series.length - 1].value), p: '+6% vs September', d: 'Best of the last 6 months' };
  return (
    <section className="screen">
      <ScreenTop
        title="Analytics"
        pills={[
          { label: 'Treatment mix', onClick: () => scrollTo('an-mix') },
          { label: 'Chairs', n: '78%', onClick: () => scrollTo('an-chairs') },
          { label: 'KPIs', n: `${low.length} low`, onClick: () => scrollTo('an-kpis') },
        ]}
      >
        <div className="chairspill">
          4.9 rating <span className="n">&middot; 184 reviews</span>
        </div>
        <div className="chairspill">
          <span className="dot" />
          {low.length} of {kpis.length} KPIs below target
        </div>
      </ScreenTop>

      <Insights title="What the numbers say" sub="October so far, with what to do about each" items={insights} />

      <div className="card patients">
        <CardHead icon={<I.trend size={17} />} title={titles[range]} sub="Thousands of hryvnia">
          <SegFilter label="Chart range" opts={['Today', 'Week', 'Month'] as const} value={range} onChange={setRange} />
          <SegFilter label="Chart or table" opts={['Chart', 'Table'] as const} value={asTable ? 'Table' : 'Chart'} onChange={(v) => setAsTable(v === 'Table')} />
          <button className="iconbtn on-card" aria-label="Open finance" onClick={() => go('finance')}>
            <I.arrowUR />
          </button>
        </CardHead>
        <div className="patients-body">
          <Hero
            plain
            k={hero.k}
            title={hero.t}
            acts={
              <button className="btn-seat" onClick={() => go('finance')}>
                Open finance <I.arrowR size={13} />
              </button>
            }
          >
            <p>{hero.p}</p>
            <p className="dim">{hero.d}</p>
          </Hero>
          <ColChart key={range} title={titles[range]} axis={axis[range]} series={series} fmt={k} table={asTable} />
        </div>
      </div>

      <div className="grid3">
        <div className="card card-pad" id="an-mix">
          <div className="chead">
            <div>
              <div className="t">Treatment mix</div>
              <div className="s">Share of visits, October</div>
            </div>
            <span className="ic" aria-hidden="true">
              <I.bars size={14} />
            </span>
          </div>
          <span className="pill-peri">{treatmentMix[0].label} leads</span>
          <div className="big">
            {treatmentMix[0].value}
            <small>%</small>
          </div>
          <div className="mix">
            {treatmentMix.map((t) => (
              <div key={t.label} className="mix-row">
                <div className="mix-top">
                  <span>{t.label}</span>
                  <span>{t.value}%</span>
                </div>
                <div className="mix-track">
                  <div className="mix-fill" style={{ width: `${t.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <ChairUtilCard id="an-chairs" />
        <KpiCard go={go} id="an-kpis" />
      </div>
    </section>
  );
}

/* ---------------- finance ---------------- */
type InvView = 'All' | 'Overdue' | 'Open' | 'Paid';
function FinanceScreen({
  paySent,
  onPay,
  go,
  dayAppts,
  sent,
  setSent,
}: {
  paySent: boolean;
  onPay: () => void;
  go: (screen: string) => void;
  dayAppts: Appt[];
  sent: string[];
  setSent: React.Dispatch<React.SetStateAction<string[]>>;
}) {
  // sending a payment link does not make an invoice paid: it shows "link sent" until the money arrives.
  // which links went out lives in App, so Pulse and a return visit to this screen see it too
  const [view, setView] = useState<InvView>('All');
  const viewOf = (s: string): InvView => (s === 'Overdue' ? 'Overdue' : s === 'Paid' ? 'Paid' : 'Open');
  const isSent = (i: (typeof invoices)[number]) => sent.includes(i.no) || (paySent && i.status === 'Overdue');
  const unpaid = invoices.filter((i) => i.status !== 'Paid');
  const overdue = invoices.filter((i) => i.status === 'Overdue');
  const unsent = unpaid.filter((i) => !isSent(i));
  const overdueUnsent = overdue.filter((i) => !isSent(i));
  const counts = { All: invoices.length, Overdue: 0, Open: 0, Paid: 0 } as Record<InvView, number>;
  invoices.forEach((i) => counts[viewOf(i.status)]++);
  const rows = invoices.filter((i) => view === 'All' || viewOf(i.status) === view);
  const sendAll = useAction(() => setSent(unpaid.map((i) => i.no)));
  const toggle = (v: InvView) => setView(view === v ? 'All' : v);
  const overdueSum = overdue.reduce((s, i) => s + i.amount, 0);
  const openSum = unpaid.reduce((s, i) => s + i.amount, 0);

  // who owes what, and where they are today: most of it can be collected at the front desk
  const apptOf = (name: string) => dayAppts.find((a) => a.name === name);
  const owedToday = unpaid.filter((i) => apptOf(i.patient));
  const inChairNow = owedToday.filter((i) => apptOf(i.patient)!.state === 'inclinic');
  const comingLater = owedToday
    .filter((i) => ['expected', 'unconfirmed'].includes(apptOf(i.patient)!.state))
    .sort((x, y) => apptOf(x.patient)!.start - apptOf(y.patient)!.start);
  const biggest = [...unpaid].sort((a, b) => b.amount - a.amount)[0];
  const bigAppt = biggest ? apptOf(biggest.patient) : undefined;
  const notDueYet = unpaid.filter((i) => (daysFromToday(i.due) ?? -1) > 0);
  const nextDue = notDueYet.length ? notDueYet[0].due : '';
  const nextDueList = notDueYet.filter((i) => i.due === nextDue);
  const insights: Insight[] = [];
  if (owedToday.length)
    insights.push({
      id: 'today',
      tone: 'peri',
      k: 'At the front desk today',
      t:
        owedToday.length === unpaid.length
          ? `All ${unpaid.length} people who owe you are in today`
          : `${owedToday.length} of ${unpaid.length} people who owe you are in today`,
      s: (
        <>
          {inChairNow.length ? `${joinNames(inChairNow.map((i) => first(i.patient)))} ${inChairNow.length === 1 ? 'is' : 'are'} in the chair now. ` : ''}
          {comingLater.length
            ? `${joinNames(comingLater.map((i) => `${first(i.patient)} (${hhmm(apptOf(i.patient)!.start)})`))} ${comingLater.length === 1 ? 'comes' : 'come'} later.`
            : ''}
        </>
      ),
      act: { label: 'Send all links', run: sendAll.run, done: !unsent.length, doneLabel: 'All links sent' },
    });
  if (biggest)
    insights.push({
      id: 'biggest',
      tone: 'warn',
      k: 'Biggest balance',
      t: `${biggest.patient}, ${money(biggest.amount)}`,
      s: (
        <>
          {Math.round((biggest.amount / openSum) * 100)}% of everything open, {relDue(biggest.due)}.
          {bigAppt?.state === 'inclinic' ? ` ${first(biggest.patient)} is in chair ${bigAppt.chair} until ${hhmm(bigAppt.start + bigAppt.dur)}.` : ''}
        </>
      ),
      act: {
        label: 'Send this link',
        run: () => setSent((p) => (p.includes(biggest.no) ? p : [...p, biggest.no])),
        done: isSent(biggest),
        doneLabel: 'Link sent',
      },
    });
  if (nextDueList.length)
    insights.push({
      id: 'next',
      tone: 'grey',
      k: 'Coming up',
      t: `${money(nextDueList.reduce((s, i) => s + i.amount, 0))} due on ${nextDue}`,
      s: (
        <>
          {joinNames(nextDueList.map((i) => first(i.patient)))}, {relDue(nextDue)}.
          {nextDueList.every((i) => apptOf(i.patient)) ? ` ${nextDueList.length === 1 ? 'Booked' : 'Both are booked'} today, so it can be paid at checkout.` : ''}
        </>
      ),
      act: { label: view === 'Open' ? 'Show all invoices' : 'Show open invoices', run: () => setView(view === 'Open' ? 'All' : 'Open') },
    });

  return (
    <section className="screen">
      <ScreenTop
        title="Invoices"
        count={invoices.length}
        pills={[
          { label: 'Overdue', n: counts.Overdue, on: view === 'Overdue', onClick: () => toggle('Overdue') },
          { label: 'Open', n: counts.Open, on: view === 'Open', onClick: () => toggle('Open') },
          { label: 'Paid', n: counts.Paid, on: view === 'Paid', onClick: () => toggle('Paid') },
        ]}
      >
        <div className="chairspill">
          <span className="dot" />
          {money(unpaid.reduce((s, i) => s + i.amount, 0))} open <span className="n">&middot; {overdue.length} overdue</span>
        </div>
      </ScreenTop>

      <Insights
        title="Where the money is"
        sub={
          <>
            {money(openSum)} open &middot; {Math.round((overdueSum / (openSum || 1)) * 100)}% of it overdue
          </>
        }
        items={insights}
      />

      <div className="card patients">
        <CardHead
          icon={<I.doc size={17} />}
          title="Invoices"
          sub={
            <>
              Today &middot; billed {money(finance.billedToday)}
              {sent.length || paySent ? <> &middot; {unpaid.length - unsent.length} links sent</> : null}
            </>
          }
        >
          <SegFilter label="Filter invoices" opts={['All', 'Overdue', 'Open', 'Paid'] as const} value={view} onChange={setView} counts={counts} />
          <button className="ghost sm" onClick={sendAll.run} aria-busy={sendAll.busy || undefined} disabled={!unsent.length}>
            <span aria-hidden="true">{sendAll.busy ? <span className="spinner" /> : <I.bolt />}</span>
            {unsent.length ? 'Send all links' : 'All links sent'}
          </button>
        </CardHead>

        <div className="patients-body">
          <Hero
            done={!overdueUnsent.length}
            k={`Overdue · due ${overdue[0]?.due ?? ''}`}
            title={money(overdueSum)}
            acts={
              overdueUnsent.length ? (
                <button className="btn-seat" onClick={onPay}>
                  Send payment links <I.arrowR size={13} />
                </button>
              ) : null
            }
          >
            <p>{joinNames(overdue.map((i) => i.patient))}</p>
            <p className="dim">{overdueUnsent.length ? `${overdue.length} invoices, no payment link yet` : 'Payment links sent, waiting for payment'}</p>
          </Hero>

          <div className="tablewrap">
            <table className="table stacked">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Amount</th>
                  <th>Due</th>
                  <th>Status</th>
                  <th>
                    <span className="sr-only">Action</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((i) => {
                  const isPaid = i.status === 'Paid';
                  const done = isSent(i);
                  const label = viewOf(i.status);
                  return (
                    <tr key={i.no}>
                      <td>
                        <div className="who">
                          <Av name={i.patient} />
                          <div>
                            <div className="nm">{i.patient}</div>
                            <div className="sub">{i.no}</div>
                          </div>
                        </div>
                      </td>
                      <td className="num cell-end">{money(i.amount)}</td>
                      <td className="sub" data-label={isPaid ? undefined : 'Due'}>
                        {isPaid ? '' : i.due}
                        {isPaid ? null : <span className={'rel' + ((daysFromToday(i.due) ?? 0) < 0 ? ' past' : '')}>{relDue(i.due)}</span>}
                      </td>
                      <td>
                        <span className={'status ' + (isPaid ? 'ok' : done ? 'peri' : label === 'Overdue' ? 'warn' : 'grey')}>
                          {isPaid ? 'Paid' : done ? `${label} · link sent` : label}
                        </span>
                      </td>
                      <td className="cell-end2" style={{ textAlign: 'right' }}>
                        {!isPaid ? (
                          <button className="ghost sm" onClick={() => setSent((p) => (p.includes(i.no) ? p : [...p, i.no]))} disabled={done}>
                            {done ? 'Sent' : 'Send link'}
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
      </div>

      <FinSnapshot onFinance paySent={paySent} onPay={onPay} go={go} />
    </section>
  );
}

/* ---------------- pulse ---------------- */
function PulseScreen({
  onAsk,
  go,
  dayAppts,
  actsFor,
  recallSent,
  onRecall,
  offerSent,
  onOffer,
  paySent,
  onPay,
  onRemind,
  linksSent,
}: {
  onAsk: (q: string) => void;
  go: (screen: string) => void;
  dayAppts: Appt[];
  actsFor: (a: Appt) => VisitActs;
  recallSent: boolean;
  onRecall: () => void;
  offerSent: boolean;
  onOffer: () => void;
  paySent: boolean;
  onPay: () => void;
  onRemind: (ids: string[]) => void;
  linksSent: string[];
}) {
  // the feed is built from the live day, so handling something here, or anywhere else, changes it
  type Item = {
    id: string;
    when: 'Now' | 'Later today';
    time: string;
    ic: React.ReactNode;
    who: string;
    line: string;
    t: React.ReactNode;
    s: React.ReactNode;
    act?: { label: string; run: () => void; done?: boolean; doneLabel?: string };
  };
  const items: Item[] = [];
  const endOf = (a: Appt) => a.start + a.dur + (a.late ?? 0) / 60;
  const nextInChair = (a: Appt) =>
    dayAppts
      .filter((x) => x.chair === a.chair && x.start > a.start && x.state !== 'finished' && x.state !== 'noshow')
      .sort((x, y) => x.start - y.start)[0];

  dayAppts
    .filter((a) => (a.state === 'expected' || a.state === 'unconfirmed') && actsFor(a).arrived)
    .forEach((a) => {
      const acts = actsFor(a);
      items.push({
        id: 'lobby-' + a.id,
        when: 'Now',
        time: hhmm(a.start),
        ic: <I.users size={14} />,
        who: a.name,
        line: 'Waiting in the lobby',
        t: <>{a.name} is in the lobby</>,
        s: acts.occupant ? (
          <>
            Booked for {hhmm(a.start)} in chair {a.chair}, which is still busy with {first(acts.occupant.name)}.
          </>
        ) : (
          <>
            Booked for {hhmm(a.start)} in chair {a.chair}, which is free now.
          </>
        ),
        act: acts.occupant ? undefined : { label: `Seat in chair ${a.chair}`, run: acts.onSeat },
      });
    });

  dayAppts
    .filter((a) => a.state === 'inclinic')
    .forEach((a) => {
      const inv = invoices.find((i) => i.patient === a.name && i.status === 'Overdue');
      if (!inv) return;
      items.push({
        id: 'collect-' + a.id,
        when: 'Now',
        time: hhmm(a.start),
        ic: <I.card size={14} />,
        who: a.name,
        line: `Owes ${money(inv.amount)}, ${relDue(inv.due)}`,
        t: (
          <>
            {a.name} owes {money(inv.amount)}, {relDue(inv.due)}
          </>
        ),
        s: (
          <>
            In chair {a.chair} until {hhmm(endOf(a))}, so the front desk can ask before {first(a.name)} leaves.
          </>
        ),
        act: { label: 'Send payment links', run: onPay, done: paySent || linksSent.includes(inv.no), doneLabel: 'Link sent' },
      });
    });

  dayAppts
    .filter((a) => a.state === 'inclinic' && a.late)
    .forEach((a) => {
      const nxt = nextInChair(a);
      const pushes = nxt && nxt.start < endOf(a);
      items.push({
        id: 'late-' + a.id,
        when: 'Now',
        time: hhmm(a.start),
        ic: <I.clock size={14} />,
        who: a.name,
        line: `Started ${a.late} min late`,
        t: (
          <>
            {a.name} started {a.late} min late
          </>
        ),
        s: pushes ? (
          <>
            Chair {a.chair} now runs to {hhmm(endOf(a))}, so {first(nxt!.name)} at {hhmm(nxt!.start)} may wait.
          </>
        ) : (
          <>
            Chair {a.chair} runs to {hhmm(endOf(a))}. Nothing else is booked there until {nxt ? hhmm(nxt.start) : 'the end of the day'}, so no one waits.
          </>
        ),
        act: { label: 'Finish visit', run: actsFor(a).onFinish },
      });
    });

  const unconf = dayAppts.filter((a) => a.state === 'unconfirmed' && !actsFor(a).arrived);
  const unreminded = unconf.filter((a) => !actsFor(a).reminded);
  if (unconf.length)
    items.push({
      id: 'confirm',
      when: 'Later today',
      time: hhmm(unconf[0].start),
      ic: <I.bell size={14} />,
      who: joinNames(unconf.map((a) => first(a.name))),
      line: `${unconf.length === 1 ? 'Has' : 'Have'} not confirmed`,
      t: <>{joinNames(unconf.map((a) => `${first(a.name)} (${hhmm(a.start)})`))} {unconf.length === 1 ? "hasn't" : "haven't"} confirmed</>,
      s: (
        <>
          {plural(Math.round(unconf.reduce((x, a) => x + a.dur, 0)), 'hour')} of chair time depend on {unconf.length === 1 ? 'this visit' : 'these visits'}.
        </>
      ),
      act: {
        label: unreminded.length === 1 ? 'Send a reminder' : 'Send reminders',
        run: () => onRemind(unreminded.map((a) => a.id)),
        done: !unreminded.length,
        doneLabel: 'Reminders sent',
      },
    });

  const fits = waitlist.filter((w) => !/morning/i.test(w.note));
  const unfit = waitlist.filter((w) => !fits.includes(w));
  items.push({
    id: 'offer',
    when: 'Later today',
    time: '16:30',
    ic: <I.sparkle size={14} />,
    who: `${fits.length} on the waitlist`,
    line: 'Fit the 16:30 opening',
    t: <>{plural(fits.length, 'waitlisted patient')} fit the 16:30 opening</>,
    s: (
      <>
        {joinNames(fits.map((w) => first(w.name)))} can take it.
        {unfit.length ? ` ${joinNames(unfit.map((w) => first(w.name)))} only does ${unfit[0].note.replace(' only', '')}.` : ''}
      </>
    ),
    act: { label: 'Send the offer', run: onOffer, done: offerSent, doneLabel: 'Offer sent' },
  });

  const freeLater = openSlots.filter((o) => o.start > NOW).map((o) => hhmm(o.start));
  dayAppts
    .filter((a) => a.state === 'noshow')
    .forEach((a) => {
      const p = patients.find((x) => x.name === a.name);
      items.push({
        id: 'missed-' + a.id,
        when: 'Later today',
        time: hhmm(a.start),
        ic: <I.users size={14} />,
        who: a.name,
        line: `Did not come at ${hhmm(a.start)}`,
        t: (
          <>
            {a.name} didn&rsquo;t come at {hhmm(a.start)}
          </>
        ),
        s: (
          <>
            {p?.treatment ?? 'Visit'} to rebook.{freeLater.length ? ` Free slots later today: ${joinNames(freeLater)}.` : ''}
          </>
        ),
        act: { label: 'Find a slot', run: () => onAsk('Any free slots?') },
      });
    });

  const open = items.filter((x) => !x.act?.done);
  const lead = open[0];
  const groups = (['Now', 'Later today'] as const)
    .map((w) => ({ w, xs: items.filter((x) => x !== lead && x.when === w) }))
    .filter((g) => g.xs.length);
  const busy = new Set(dayAppts.filter((a) => a.state === 'inclinic').map((a) => a.chair)).size;
  const overdueRecalls = recalls.filter((r) => /overdue/.test(r.due));
  return (
    <section className="screen">
      <ScreenTop
        title="Pulse"
        count={open.length}
        pills={[
          { label: 'Waitlist', n: waitlist.length, onClick: () => scrollTo('pu-wait') },
          { label: 'Recalls', n: recalls.length, onClick: () => scrollTo('pu-recalls') },
          { label: 'Open slots', n: openSlots.filter((o) => o.start > NOW).length, onClick: () => go('dashboard') },
        ]}
      >
        <div className="chairspill">
          <span className="dot" />
          {busy} of 4 chairs busy <span className="n">&middot; next free {freeLater[0] ?? 'tomorrow'}</span>
        </div>
      </ScreenTop>

      <div className="card patients">
        <CardHead
          icon={<I.pulse size={17} />}
          title="Live feed"
          sub={<>{open.length ? `${plural(open.length, 'thing')} to act on, most urgent first` : 'Nothing needs you right now'}</>}
        >
          <button className="ghost sm" onClick={() => onAsk('What needs my attention?')}>
            <I.mic size={13} /> Ask the assistant
          </button>
        </CardHead>
        <div className="patients-body">
          {lead ? (
            <Hero
              k={`Most urgent · ${lead.when === 'Now' ? 'now' : 'later today'}`}
              title={lead.who}
              acts={
                lead.act ? (
                  <button className="btn-seat" onClick={lead.act.run}>
                    {lead.act.label} <I.arrowR size={13} />
                  </button>
                ) : null
              }
            >
              <p>{lead.line}</p>
              <p className="dim">{lead.s}</p>
            </Hero>
          ) : (
            <Hero done k="All clear" title="Nothing needs you">
              <p>Everything in the feed is handled.</p>
            </Hero>
          )}
          <div className="feed">
            {groups.map((g) => (
              <div key={g.w} className="feed-group">
                <div className="feed-h">{g.w}</div>
                {g.xs.map((f) => (
                  <div className={'feed-item' + (f.act?.done ? ' done' : '')} key={f.id}>
                    <span className="feed-ic">{f.act?.done ? <I.check size={14} /> : f.ic}</span>
                    <div>
                      <div className="feed-t">{f.t}</div>
                      <div className="feed-s">{f.s}</div>
                    </div>
                    {f.act ? (
                      <button className="ghost sm feed-act" onClick={f.act.run} disabled={f.act.done}>
                        {f.act.done ? f.act.doneLabel : f.act.label}
                      </button>
                    ) : null}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="row-2">
        <div className="card card-pad" id="pu-wait">
          <div className="chead">
            <div>
              <div className="t">Waitlist</div>
              <div className="s">Waiting for a slot</div>
            </div>
            <button className="ic" aria-label="Ask about the waitlist" onClick={() => onAsk('Offer 16:30 to the waitlist')}>
              <I.sparkle size={13} />
            </button>
          </div>
          <div className="big">{waitlist.length}</div>
          <div className="small-note">
            {fits.length} fit the 16:30 opening{offerSent ? ' · offer sent' : ''}
          </div>
          <div className="feed list">
            {waitlist.length === 0 ? <EmptyNote title="No one is waiting for a slot" sub="New requests land here." /> : null}
            {waitlist.map((w) => (
              <div className="feed-item" key={w.name}>
                <Av name={w.name} />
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

        <div className="card card-pad" id="pu-recalls">
          <div className="chead">
            <div>
              <div className="t">Recalls due</div>
              <div className="s">{overdueRecalls.length} overdue</div>
            </div>
            <span className="ic" aria-hidden="true">
              <I.bell size={14} />
            </span>
          </div>
          <div className="big">{recalls.length}</div>
          <div className="small-note">{recallSent ? 'Recall messages sent, waiting for bookings' : 'Hygiene and check-up recalls'}</div>
          <div className="feed list">
            {recalls.length === 0 ? <EmptyNote title="No recalls due this week" /> : null}
            {recalls.map((r) => (
              <div className="feed-item" key={r.name}>
                <Av name={r.name} />
                <div>
                  <div className="feed-t">{r.name}</div>
                  <div className="feed-s">
                    last {r.last} &middot; {r.due}
                  </div>
                </div>
                {/overdue/.test(r.due) ? <span className="status warn feed-end">Overdue</span> : null}
              </div>
            ))}
          </div>
          <GoBtn label={recallSent ? `Recall messages sent to ${recalls.length}` : `Recall ${recalls.length} patients`} onClick={onRecall} disabled={recallSent} />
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
  const [recallSent, setRecallSent] = useState(false);
  const [linksSent, setLinksSent] = useState<string[]>([]);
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
  const sendRecall = () => {
    setRecallSent(true);
    notify(`Recall messages sent to ${recalls.length} patients`, () => setRecallSent(false));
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

  const actsFor = (v: Appt): VisitActs => ({
    arrived: arrivedIds.includes(v.id),
    reminded: remindedIds.includes(v.id),
    occupant: occupantOf(v.chair, v.id),
    onCheckIn: () => checkIn(v),
    onSeat: () => seat(v),
    onFinish: () => finish(v),
    onNoShow: () => noShow(v),
    onRemind: () => remind([v.id]),
    onPatient: () => {
      setPatientQuery(v.name);
      setScreen('patients');
    },
    onInvoice: () => setScreen('finance'),
    onWaitlist: () => setScreen('pulse'),
    onFinishOccupant: () => {
      const occ = occupantOf(v.chair, v.id);
      if (occ) finish(occ);
    },
    onClose: closeVisit,
  });
  const visitActs: VisitActs | null = visit ? actsFor(visit) : null;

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
        {/* the greeting steps back to one line; the headline is what the day looks like */}
        <div>
          <p className="greet-hi">Good afternoon, Emma</p>
          <h1 className="greet">
            {dayAppts.length} visits today<span> &middot; {suggestions ? `${plural(suggestions, 'thing needs', 'things need')} you` : 'nothing needs you'}</span>
          </h1>
        </div>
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
      {screen === 'patients' && (
        <PatientsScreen
          initialQuery={patientQuery}
          dayAppts={dayAppts}
          nextUpId={nextUp?.id}
          actsFor={actsFor}
          onOpenVisit={openVisit}
          openVisit={visitId ?? undefined}
          paySent={paySent}
          onPay={sendPay}
          go={setScreen}
          onAsk={(q) => ask(q, true)}
          onRemind={remind}
        />
      )}
      {screen === 'analytics' && <AnalyticsScreen go={setScreen} onAsk={(q) => ask(q, true)} recallSent={recallSent} onRecall={sendRecall} />}
      {screen === 'finance' && <FinanceScreen paySent={paySent} onPay={sendPay} go={setScreen} dayAppts={dayAppts} sent={linksSent} setSent={setLinksSent} />}
      {screen === 'pulse' && (
        <PulseScreen
          onAsk={(q) => ask(q, true)}
          go={setScreen}
          dayAppts={dayAppts}
          actsFor={actsFor}
          recallSent={recallSent}
          onRecall={sendRecall}
          offerSent={offerSent}
          onOffer={sendOffer}
          paySent={paySent}
          onPay={sendPay}
          onRemind={remind}
          linksSent={linksSent}
        />
      )}
      </main>

      {visit && visitActs && (screen === 'dashboard' || screen === 'patients') ? <VisitSheet a={visit} acts={visitActs} /> : null}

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
