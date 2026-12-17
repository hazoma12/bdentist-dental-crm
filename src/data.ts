export type ApptState = 'expected' | 'inclinic' | 'finished' | 'noshow' | 'unconfirmed';

export type Appt = {
  id: string;
  name: string;
  detail: string;
  chair: 1 | 2 | 3 | 4;
  start: number; // hours after 09:00
  dur: number; // hours
  state: ApptState;
  badge?: boolean;
  late?: number;
};

export type OpenSlot = {
  id: string;
  chair: 1 | 2 | 3 | 4;
  start: number;
  dur: number;
  label: string;
};

export const DAY_START = 9;
export const DAY_HOURS = 9; // 09:00 -> 18:00

export const chairs: { n: 1 | 2 | 3 | 4; doctor: string; pct: number; note: string }[] = [
  { n: 1, doctor: 'Kovai', pct: 92, note: 'Root canal' },
  { n: 2, doctor: 'Melnyk', pct: 85, note: 'Braces' },
  { n: 3, doctor: 'Sydorenko', pct: 71, note: 'free \u219212:30' },
  { n: 4, doctor: 'Sydorenko', pct: 64, note: 'free \u219215:00' },
];

export const appts: Appt[] = [
  { id: 'a1', name: 'Andrii Boiko', detail: 'Filling #36', chair: 1, start: 0.75, dur: 1, state: 'finished' },
  { id: 'a2', name: 'Olena Hnatiuk', detail: 'Hygiene', chair: 2, start: 0.3, dur: 1, state: 'finished' },
  { id: 'a3', name: 'Iryna Kovalenko', detail: 'No-show', chair: 3, start: 1.2, dur: 0.7, state: 'noshow' },
  { id: 'a4', name: 'Maksym Lysenko', detail: 'Root canal #46', chair: 1, start: 2, dur: 1, state: 'inclinic', late: 15 },
  { id: 'a5', name: 'Taras Shevchuk', detail: 'Implant, stage 2', chair: 2, start: 2, dur: 1, state: 'inclinic' },
  { id: 'a6', name: 'Sofiia Kravets', detail: 'Braces adj.', chair: 3, start: 2.5, dur: 0.8, state: 'expected' },
  { id: 'a7', name: 'Mariia Oliinyk', detail: 'Whitening', chair: 3, start: 4 + 40 / 60, dur: 1, state: 'expected' },
  { id: 'a8', name: 'Denys Pavlenko', detail: 'Extraction #38', chair: 2, start: 5, dur: 1, state: 'expected' },
  { id: 'a9', name: 'Yuliia Romaniuk', detail: 'Hygiene', chair: 2, start: 6, dur: 1, state: 'unconfirmed' },
  { id: 'a10', name: 'Anna Moroz', detail: 'Consultation', chair: 1, start: 7, dur: 1, state: 'expected' },
  { id: 'a11', name: 'Viktor Havryliuk', detail: 'Crown #24', chair: 3, start: 7.5, dur: 1, state: 'unconfirmed', badge: true },
];

export const openSlots: OpenSlot[] = [
  { id: 'o1', chair: 2, start: 3, dur: 0.5, label: '30 min' },
  { id: 'o2', chair: 1, start: 4, dur: 1, label: '60 min' },
  { id: 'o3', chair: 4, start: 7, dur: 1.5, label: '90 min' },
  { id: 'o4', chair: 3, start: 8.5, dur: 0.5, label: '30 min' },
];

// ends at 16:25 so it never sits on top of Viktor's 16:30
export const offer = { chair: 3 as const, start: 6.0, dur: 1.42, label: 'Offer 16:30', sub: '2 waitlisted fit' };

// Production, in thousands of hryvnia, one point per hour 09:00-18:00
export const production = [3.4, 4.6, 7.4, 5.6, 3.1, 4.4, 6.2, 4.2, 5.8, 3.5];
export const productionHours = ['09', '10', '11', '12', '13', '14', '15', '16', '17', '18'];
export const productionNow = 2; // 11:00

export const finance = {
  billedToday: 42600,
  collected: 236900,
  avgTicket: 2840,
  patientBalance: 5700,
  collectionRate: 87,
  plan: 55000,
  productionToday: 48200,
  pending: 3900,
  deferred: 1800,
  outstandingPatients: 2,
  patientPortion: 36900,
};

export const kpis = [
  { label: 'Acceptance', value: 68, target: 80 },
  { label: 'Recall', value: 79, target: 80 },
  { label: 'Completed', value: 82, target: 80 },
  { label: 'Conversion', value: 61, target: 75 },
  { label: 'No redos', value: 94, target: 85 },
];

export const waitlist = [
  { name: 'Oleh Tkachenko', need: 'Crown prep', note: 'any chair, 16:30+' },
  { name: 'Natalia Bondar', need: 'Hygiene', note: 'mornings only' },
  { name: 'Petro Melnyk', need: 'Filling #26', note: 'flexible' },
];

export const recalls = [
  { name: 'Kateryna Shevchenko', last: 'Mar 2025', due: 'overdue 4 months' },
  { name: 'Ihor Danyliuk', last: 'Jun 2025', due: 'due this week' },
  { name: 'Lesia Koval', last: 'Jan 2025', due: 'overdue 6 months' },
  { name: 'Roman Babenko', last: 'Aug 2025', due: 'due in 2 weeks' },
];

export const patients = [
  { id: 'p1', name: 'Sofiia Kravets', treatment: 'Braces adjustment', phone: '+380 67 214 88 02', last: '02 Oct 2026', next: 'Today, 11:30', balance: 0, status: 'In lobby' },
  { id: 'p2', name: 'Maksym Lysenko', treatment: 'Root canal #46', phone: '+380 50 918 34 71', last: '18 Sep 2026', next: 'Today, 11:00', balance: 1200, status: 'In clinic' },
  { id: 'p3', name: 'Taras Shevchuk', treatment: 'Implant, stage 2', phone: '+380 63 447 19 55', last: '05 Oct 2026', next: 'Today, 11:00', balance: 8400, status: 'In clinic' },
  { id: 'p4', name: 'Andrii Boiko', treatment: 'Filling #36', phone: '+380 99 210 76 40', last: 'Today', next: 'Today, 09:45', balance: 0, status: 'Finished' },
  { id: 'p5', name: 'Olena Hnatiuk', treatment: 'Hygiene', phone: '+380 68 330 51 27', last: 'Today', next: 'Today, 09:20', balance: 450, status: 'Finished' },
  { id: 'p6', name: 'Yuliia Romaniuk', treatment: 'Hygiene', phone: '+380 66 802 44 19', last: '12 Jun 2026', next: 'Today, 15:00', balance: 900, status: 'Unconfirmed' },
  { id: 'p7', name: 'Viktor Havryliuk', treatment: 'Crown #24', phone: '+380 93 118 62 08', last: '28 Sep 2026', next: 'Today, 16:30', balance: 3100, status: 'Unconfirmed' },
  { id: 'p8', name: 'Anna Moroz', treatment: 'Consultation', phone: '+380 67 905 31 66', last: 'first visit', next: 'Today, 16:00', balance: 0, status: 'Expected' },
  { id: 'p9', name: 'Iryna Kovalenko', treatment: 'Hygiene', phone: '+380 50 224 87 13', last: '20 Aug 2026', next: 'No-show today', balance: 700, status: 'No-show' },
  { id: 'p10', name: 'Mariia Oliinyk', treatment: 'Whitening', phone: '+380 63 771 20 94', last: '01 Jul 2026', next: 'Today, 13:40', balance: 0, status: 'Expected' },
];

export const invoices = [
  { no: 'INV-2418', patient: 'Taras Shevchuk', amount: 8400, due: '28 Oct', status: 'Overdue' },
  { no: 'INV-2417', patient: 'Viktor Havryliuk', amount: 3100, due: '28 Oct', status: 'Overdue' },
  { no: 'INV-2416', patient: 'Maksym Lysenko', amount: 1200, due: '02 Nov', status: 'Sent' },
  { no: 'INV-2415', patient: 'Yuliia Romaniuk', amount: 900, due: '02 Nov', status: 'Sent' },
  { no: 'INV-2414', patient: 'Olena Hnatiuk', amount: 450, due: 'Paid', status: 'Paid' },
  { no: 'INV-2413', patient: 'Iryna Kovalenko', amount: 700, due: 'Paid', status: 'Paid' },
];

export const treatmentMix = [
  { label: 'Hygiene', value: 34 },
  { label: 'Restorative', value: 26 },
  { label: 'Ortho', value: 18 },
  { label: 'Implants', value: 14 },
  { label: 'Whitening', value: 8 },
];

export const monthProduction = [
  { label: 'May', value: 742 },
  { label: 'Jun', value: 815 },
  { label: 'Jul', value: 690 },
  { label: 'Aug', value: 880 },
  { label: 'Sep', value: 912 },
  { label: 'Oct', value: 968 },
];

const uah = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'UAH',
  currencyDisplay: 'narrowSymbol',
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
});

export const money = (n: number) => uah.format(n);
