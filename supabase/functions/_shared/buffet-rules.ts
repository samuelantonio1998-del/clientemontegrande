const lisbonDateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Lisbon",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function calendarDay(date: Date): string {
  const parts = lisbonDateFormatter.formatToParts(date);
  return ["year", "month", "day"]
    .map((type) => parts.find((part) => part.type === type)?.value ?? "")
    .join("-");
}

// A benefit earned today can only be used from the next Lisbon calendar day.
export function canRedeemOnLaterDay(earnedAt: string | null, now = new Date()): boolean {
  // Legacy benefits have no recorded earning timestamp.
  if (!earnedAt) return true;
  const earnedDate = new Date(earnedAt);
  if (!Number.isFinite(earnedDate.getTime()) || !Number.isFinite(now.getTime())) return false;
  return calendarDay(now) > calendarDay(earnedDate);
}

export const canRedeemBuffet = canRedeemOnLaterDay;
export const canRedeemDiscount = canRedeemOnLaterDay;

export function pointsAfterBuffet(currentPoints: number): number {
  return currentPoints >= 200 ? currentPoints - 200 : currentPoints;
}