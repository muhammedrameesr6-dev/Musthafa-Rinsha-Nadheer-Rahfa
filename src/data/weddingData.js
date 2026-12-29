// Flip to false to restore the full wedding invitation website.
export const SITE_SUSPENDED = true;

export const WEDDING_TARGET_MS = new Date('2027-01-03T11:00:00+05:30').getTime();

export const VENUE = {
  name: 'Liya Auditorium',
  address: 'Changaleeri Road, Mannarkkad',
  dateLabel: 'Sunday, 3 January 2027',
  timeLabel: '11:00 AM – 2:00 PM',
  shortDate: '03 JANUARY 2027',
  shortVenue: 'Liya Auditorium, Mannarkkad',
  mapsUrl: 'https://maps.app.goo.gl/nKQU9m1Tr35kVDs77?g_st=iw&utm_source=chatgpt.com',
};

export const CALENDAR_SUMMARY = [
  { v: '03', l: 'Date' },
  { v: 'JAN', l: 'Month' },
  { v: '2027', l: 'Year' },
  { v: '11:00 AM', l: 'To 2:00 PM' },
];

export const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Wedding:+Musthafa+%26+Rinsha+|+Nadheer+%26+Rahfa&dates=20270103T053000Z/20270103T083000Z&details=With+the+blessings+of+our+families,+you+are+warmly+invited+to+celebrate+the+weddings+of+Musthafa+%26+Rinsha+and+Nadheer+%26+Rahfa.&location=Liya+Auditorium,+Changaleeri+Road,+Mannarkkad';

export const COUPLES = [
  {
    id: 'couple-1',
    title: 'Musthafa & Rinsha',
    first: {
      role: 'Groom',
      name: 'Musthafa',
      parents: 'Son of Khalid & Naseema',
      house: 'Malliyil House, Changaleeri PO',
    },
    second: {
      role: 'Bride',
      name: 'Rinsha',
      parents: 'Daughter of Rafeeq & Sabina',
      house: 'Kuthukallan House, Changaleeri PO',
    },
  },
  {
    id: 'couple-2',
    title: 'Nadheer & Rahfa',
    first: {
      role: 'Bride',
      name: 'Rahfa',
      parents: 'Daughter of Khalid & Naseema',
      house: 'Malliyil House, Changaleeri PO',
    },
    second: {
      role: 'Groom',
      name: 'Nadheer',
      parents: 'Son of Muhammed Ali & Jameela',
      house: 'Parambil, Peedika',
    },
  },
];

export const WISHES_STORAGE_KEY = 'musthafa_rinsha_nadheer_rahfa_wishes';

export const DEFAULT_WISHES = [
  {
    id: 'w1',
    guest_name: 'Uncle & Family',
    message:
      'May Allah bless both couples with endless love, peace, and prosperity. Baarakallaahu lakuma!',
  },
  {
    id: 'w2',
    guest_name: 'Friends & Well-Wishers',
    message:
      'Heartiest congratulations to Musthafa & Rinsha and Nadheer & Rahfa! Wishing you all a lifetime of eternal happiness.',
  },
];
