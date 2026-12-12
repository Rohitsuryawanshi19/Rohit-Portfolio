export function normalizeTechName(value: string): string {
  return value.trim().toLowerCase().replace(/\.js$/, '');
}

export function getShortProjectName(title: string): string {
  const dashIndex = title.indexOf(' — ');
  const base = dashIndex > 0 ? title.slice(0, dashIndex) : title;
  if (base === 'SignSense Studio') return 'SignSense';
  if (base === 'EdTech CRM & Inquiry System') return 'EdTech CRM';
  return base;
}
