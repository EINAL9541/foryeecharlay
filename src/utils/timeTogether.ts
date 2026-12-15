export interface TimeTogether {
  years: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
}

const MS_PER_MINUTE = 60_000;
const MS_PER_HOUR = 3_600_000;
const MS_PER_DAY = 86_400_000;

/**
 * Computes calendar years plus remaining days, hours, minutes, and seconds
 * elapsed since `startDateISO`, along with total whole days together.
 */
export function calculateTimeTogether(startDateISO: string, now: Date = new Date()): TimeTogether {
  const start = new Date(startDateISO);
  if (Number.isNaN(start.getTime()) || now.getTime() <= start.getTime()) {
    return { years: 0, days: 0, hours: 0, minutes: 0, seconds: 0, totalDays: 0 };
  }

  let years = now.getFullYear() - start.getFullYear();
  const latestAnniversary = new Date(start.getTime());
  latestAnniversary.setFullYear(start.getFullYear() + years);

  if (latestAnniversary.getTime() > now.getTime()) {
    years = Math.max(0, years - 1);
    latestAnniversary.setFullYear(start.getFullYear() + years);
  }

  const remainderMs = Math.max(0, now.getTime() - latestAnniversary.getTime());
  const days = Math.floor(remainderMs / MS_PER_DAY);
  const hours = Math.floor((remainderMs % MS_PER_DAY) / MS_PER_HOUR);
  const minutes = Math.floor((remainderMs % MS_PER_HOUR) / MS_PER_MINUTE);
  const seconds = Math.floor((remainderMs % MS_PER_MINUTE) / 1000);
  const totalDays = Math.max(0, Math.floor((now.getTime() - start.getTime()) / MS_PER_DAY));

  return { years, days, hours, minutes, seconds, totalDays };
}

/**
 * Replaces `{key}` and `{{key}}` tokens inside configured copy strings.
 */
export function interpolateTemplate(
  template: string,
  variables: Record<string, string | number>,
): string {
  return template.replace(/\{\{?(\w+)\}?\}/g, (match, key: string) => {
    return key in variables ? String(variables[key]) : match;
  });
}
