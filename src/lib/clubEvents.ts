export const CALENDAR_ID = '3ff40b04552d5439a46741cbeeda7f088f97d63364d3f882e56669bec454f7e1@group.calendar.google.com';
export const API_KEY     = 'AIzaSyBk9L2xQmzqI83AEWWlJyNoYIwxtUBDo-4';

// Only Sober Rebel Club events are shown; anything else on the calendar is ignored.
export function isClubEvent(e: any) {
  // A 🚫 or "canceled" in the title hides that date from the cards and countdown.
  return !!e.summary && !/🚫|cancell?ed/i.test(e.summary) && /bbc cohort|check[\s-]?in|journal|sober rebel|rebel flow|reflect|seasonal recovery|women.?s meeting|voices? of recovery|^(virtual|in[\s-]?person)\s*:/i.test(e.summary);
}
