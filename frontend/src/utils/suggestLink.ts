/**
 * Address of the "suggest an update" form for one school. The school (and topic) go in the fragment, not the query:
 * /suggest is disallowed in robots.txt, and Google listed about 17,000 /suggest?school=… addresses as "Indexed,
 * though blocked by robots.txt" (Search Console, 18 Dec 2026). Crawlers drop the fragment, so every link is just /suggest.
 */
export function suggestHref(slug: string, topic?: string): string {
  const params = new URLSearchParams({ school: slug, ...(topic ? { topic } : {}) });
  return `/suggest#${params.toString()}`;
}

/** Reads school and topic from the query (old links, the school picker) or the fragment (suggestHref). */
export function suggestParams(search: URLSearchParams, hash: string): { school: string; topic: string | null } {
  const fromHash = new URLSearchParams(hash.replace(/^#/, ''));
  return { school: search.get('school') ?? fromHash.get('school') ?? '', topic: search.get('topic') ?? fromHash.get('topic') };
}
