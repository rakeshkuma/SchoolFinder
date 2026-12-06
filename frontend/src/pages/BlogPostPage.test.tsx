import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { ANSWER_KEY_SETS_LINK, ANSWER_KEY_SETS_PATH } from '../content/jnvstLinks';
import { BlogPostPage } from './BlogPages';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

vi.mock('../services/blogApi', async (original) => ({
  ...(await original<typeof import('../services/blogApi')>()),
  blogService: {
    article: (slug: string) => Promise.resolve({
      card: {
        slug, title: 'Fixture article', excerpt: 'Fixture.', category: 'GOVERNMENT_SCHOOLS', coverImageUrl: null, coverImageAlt: null,
        authorName: 'Fixture', publishedAt: '2026-11-27T00:00:00Z', minutesToRead: 1, tags: [], featured: false, sponsored: false,
        lastReviewedOn: null,
      },
      body: 'Fixture body.', updatedAt: '2026-11-27T00:00:00Z', sources: [], faqs: [], related: [], previous: null, next: null,
    }),
  },
}));

/** The text of the article page's link to the answer keys, if it has one. */
async function answerKeyLink(slug: string) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={[`/blog/${slug}`]}>
        <Routes><Route path="/blog/:slug" element={<BlogPostPage />} /></Routes>
      </MemoryRouter>,
    );
  });
  expect(container.querySelector('h1')?.textContent).toBe('Fixture article');
  const text = container.querySelector(`a[href="${ANSWER_KEY_SETS_PATH}"]`)?.textContent;
  act(() => root.unmount());
  container.remove();
  return text;
}

it('links to the answer keys from the Navodaya admission article only', async () => {
  expect(await answerKeyLink('jnv-admission-guide-jnvst-class-6')).toBe(ANSWER_KEY_SETS_LINK.en);
  expect(await answerKeyLink('another-article')).toBeUndefined();
});
