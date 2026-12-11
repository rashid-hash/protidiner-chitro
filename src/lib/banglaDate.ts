const BANGLA_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

const BANGLA_DAYS = [
  'রবিবার',
  'সোমবার',
  'মঙ্গলবার',
  'বুধবার',
  'বৃহস্পতিবার',
  'শুক্রবার',
  'শনিবার',
];

const BANGLA_MONTHS = [
  'বৈশাখ', 'জ্যৈষ্ঠ', 'আষাঢ়', 'শ্রাবণ', 'ভাদ্র', 'আশ্বিন',
  'কার্তিক', 'অগ্রহায়ণ', 'পৌষ', 'মাঘ', 'ফাল্গুন', 'চৈত্র',
];

const ENGLISH_MONTHS_BN = [
  'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
  'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর',
];

export function toBanglaDigits(input: number | string): string {
  return String(input).replace(/\d/g, (d) => BANGLA_DIGITS[Number(d)]);
}

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function getFormattedHeaderDate(date: Date = new Date()): string {
  // বাংলাদেশ সময় (Asia/Dhaka) নিশ্চিত করা
  const dhakaDate = new Date(
    date.toLocaleString('en-US', { timeZone: 'Asia/Dhaka' })
  );

  const gDay = dhakaDate.getDate();
  const gMonth = dhakaDate.getMonth(); // 0 - 11
  const gYear = dhakaDate.getFullYear();
  const dayName = BANGLA_DAYS[dhakaDate.getDay()];

  let bDay = 1;
  let bMonthIdx = 0;
  let bYear = gYear - 593;

  const leap = isLeapYear(gYear);

  if (gMonth === 0) {
    bYear = gYear - 594;
    if (gDay <= 14) { bMonthIdx = 8; bDay = gDay + 16; }
    else { bMonthIdx = 9; bDay = gDay - 14; }
  } else if (gMonth === 1) {
    bYear = gYear - 594;
    if (gDay <= 13) { bMonthIdx = 9; bDay = gDay + 17; }
    else { bMonthIdx = 10; bDay = gDay - 13; }
  } else if (gMonth === 2) {
    bYear = gYear - 594;
    if (gDay <= 14) { bMonthIdx = 10; bDay = gDay + (leap ? 16 : 15); }
    else { bMonthIdx = 11; bDay = gDay - 14; }
  } else if (gMonth === 3) {
    if (gDay <= 13) { bYear = gYear - 594; bMonthIdx = 11; bDay = gDay + 17; }
    else { bMonthIdx = 0; bDay = gDay - 13; }
  } else if (gMonth === 4) {
    if (gDay <= 14) { bMonthIdx = 0; bDay = gDay + 17; }
    else { bMonthIdx = 1; bDay = gDay - 14; }
  } else if (gMonth === 5) {
    if (gDay <= 14) { bMonthIdx = 1; bDay = gDay + 17; }
    else { bMonthIdx = 2; bDay = gDay - 14; }
  } else if (gMonth === 6) {
    if (gDay <= 15) { bMonthIdx = 2; bDay = gDay + 16; }
    else { bMonthIdx = 3; bDay = gDay - 15; }
  } else if (gMonth === 7) {
    if (gDay <= 15) { bMonthIdx = 3; bDay = gDay + 16; }
    else { bMonthIdx = 4; bDay = gDay - 15; }
  } else if (gMonth === 8) {
    if (gDay <= 15) { bMonthIdx = 4; bDay = gDay + 16; }
    else { bMonthIdx = 5; bDay = gDay - 15; }
  } else if (gMonth === 9) {
    if (gDay <= 16) { bMonthIdx = 5; bDay = gDay + 15; }
    else { bMonthIdx = 6; bDay = gDay - 16; }
  } else if (gMonth === 10) {
    if (gDay <= 15) { bMonthIdx = 6; bDay = gDay + 15; }
    else { bMonthIdx = 7; bDay = gDay - 15; }
  } else {
    if (gDay <= 15) { bMonthIdx = 7; bDay = gDay + 15; }
    else { bMonthIdx = 8; bDay = gDay - 15; }
  }

  const banglaPart = `${toBanglaDigits(bDay)} ${BANGLA_MONTHS[bMonthIdx]} ${toBanglaDigits(bYear)}`;
  const englishPart = `${toBanglaDigits(gDay)} ${ENGLISH_MONTHS_BN[gMonth]} ${toBanglaDigits(gYear)}`;

  return `${dayName}, ${banglaPart} | ${englishPart}`;
}

export function formatRelativeBanglaTime(date: Date): string {
  const diffMs = Date.now() - new Date(date).getTime();
  const diffMin = Math.floor(diffMs / 60000);

  if (diffMin < 1) return "এইমাত্র";
  if (diffMin < 60) return `${toBanglaDigits(diffMin)} মিনিট আগে`;

  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${toBanglaDigits(diffHr)} ঘণ্টা আগে`;

  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 7) return `${toBanglaDigits(diffDay)} দিন আগে`;

  return getFormattedHeaderDate(new Date(date)).split("|")[1]?.trim() || "";
}