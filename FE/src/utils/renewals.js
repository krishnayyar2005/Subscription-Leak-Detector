// Pure renewal-date calculations and formatting helpers (ported from old_frontend/calendar/js/calendar.js).

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const CATEGORY_ICONS = {
  Video: 'play_circle',
  Music: 'music_note',
  Gaming: 'sports_esports',
  Software: 'computer',
  Cloud: 'cloud',
  Productivity: 'task_alt',
  Other: 'category',
};

function advanceDateByCycle(dateObj, cycle) {
  if (cycle === 'Monthly') {
    dateObj.setMonth(dateObj.getMonth() + 1);
    return true;
  }
  if (cycle === 'Yearly') {
    dateObj.setFullYear(dateObj.getFullYear() + 1);
    return true;
  }
  if (cycle === 'Weekly') {
    dateObj.setDate(dateObj.getDate() + 7);
    return true;
  }
  // Safety guard: return false for unrecognised cycles so callers break out of while loops.
  return false;
}

export function getUrgencyClass(diffDays) {
  if (diffDays < 0) return 'overdue';
  if (diffDays <= 3) return 'soon';
  return 'later';
}

export function formatDateShort(dateObj) {
  const m = MONTH_NAMES[dateObj.getMonth()].substring(0, 3);
  const d = dateObj.getDate();
  return `${m} ${d}`;
}

export function getIconForCategory(category) {
  return CATEGORY_ICONS[category] || 'category';
}

// Finds the next renewal relative to today (or recently overdue within 14 days).
export function getNextRenewal(sub, today) {
  if (!sub.date) return null;
  const d = new Date(sub.date);
  if (Number.isNaN(d.getTime())) return null;
  d.setHours(0, 0, 0, 0);
  let prevD = new Date(d);

  while (d < today) {
    prevD = new Date(d);
    if (!advanceDateByCycle(d, sub.cycle)) {
      return null;
    }
  }

  if (prevD < today) {
    const daysOverdue = Math.floor((today - prevD) / 86400000);
    if (daysOverdue <= 14 && daysOverdue > 0) {
      return { ...sub, nextDate: prevD, diffDays: -daysOverdue };
    }
  }

  return { ...sub, nextDate: d, diffDays: Math.floor((d - today) / 86400000) };
}

// Projects all subscription renewal occurrences that land inside the given (year, month).
export function getRenewalsForMonth(subs, year, month) {
  const results = [];
  const viewStart = new Date(year, month, 1);
  const viewEnd = new Date(year, month + 1, 0);

  subs.forEach((sub) => {
    if (!sub.date) return;
    const d = new Date(sub.date);
    if (Number.isNaN(d.getTime())) return;
    d.setHours(0, 0, 0, 0);

    while (d < viewStart) {
      if (!advanceDateByCycle(d, sub.cycle)) {
        return;
      }
    }

    while (d >= viewStart && d <= viewEnd) {
      results.push({ ...sub, gridDate: new Date(d) });
      if (!advanceDateByCycle(d, sub.cycle)) {
        break;
      }
    }
  });

  return results;
}
