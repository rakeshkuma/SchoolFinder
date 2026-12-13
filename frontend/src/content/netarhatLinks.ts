/**
 * Links to the Netarhat 2026-27 answer key page from the other Netarhat pages, kept apart from the page's content so a
 * page that only links to it does not load its text.
 */
import type { Bi } from './examPrep';

export const NETARHAT_ANSWER_KEY_PATH = '/exams/netarhat/2026-27-answer-key';

/** The link from the other Netarhat pages (the server's HTML words it the same way: SeoBodyService.NETARHAT_ANSWER_KEY_LINK). */
export const NETARHAT_ANSWER_KEY_LINK: Bi = {
  en: 'Netarhat answer key 2026-27: status for the 6 December 2026 exam, pattern and marks calculator',
  hi: 'नेतरहाट आंसर की 2026-27: 6 दिसंबर 2026 की परीक्षा की स्थिति, पैटर्न और अंक-गणक',
};
