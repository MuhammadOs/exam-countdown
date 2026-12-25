// All date/time logic lives here (spec 5.2).

// "2026-01-10" + "09:30" from the native inputs → ISO timestamp, read in the device's own timezone.
// Built from numbers (not by gluing strings), so the calendar day never shifts.
export function localDateTimeToIso(date: string, time: string): string | null {
  const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  const t = /^(\d{2}):(\d{2})/.exec(time);
  if (!d || !t) return null;
  const [year, month, day, hour, minute] = [+d[1], +d[2], +d[3], +t[1], +t[2]];
  const value = new Date(year, month - 1, day, hour, minute, 0, 0);
  if (Number.isNaN(value.getTime()) || value.getMonth() !== month - 1 || value.getDate() !== day) return null;
  return value.toISOString();
}
