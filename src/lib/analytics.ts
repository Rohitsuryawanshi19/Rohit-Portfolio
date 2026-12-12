import { track } from '@vercel/analytics';

export type PortfolioEvent =
  | 'resume_download'
  | 'project_click'
  | 'case_study_open'
  | 'contact_submit';

export function trackEvent(
  event: PortfolioEvent,
  properties?: Record<string, string | number | boolean>
): void {
  try {
    track(event, properties);
  } catch {
    // Ignore analytics blockers or network restriction errors
  }
}
