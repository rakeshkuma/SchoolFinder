import { act } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, type Rendered } from '../../test/render';

import { EnquiryButton } from './EnquiryForm';

const { track } = vi.hoisted(() => ({ track: vi.fn() }));
vi.mock('../../utils/analytics', () => ({ track }));
vi.mock('../../services/publicApi', () => ({ schoolService: {} }));

/** Test fixture; describes no real school. */
const school = { id: 42, name: 'Fixture Hill School', classesOffered: [] };

describe('EnquiryButton', () => {
  let view: Rendered | undefined;
  afterEach(() => { view?.unmount(); track.mockClear(); });

  it('opens the form and reports which button opened it, with the school id only', () => {
    view = render(<EnquiryButton school={school} place="admissions" />);
    act(() => view!.container.querySelector('button')!.click());
    expect(document.querySelector('[role="dialog"]')).not.toBeNull();
    expect(track).toHaveBeenCalledWith('enquiry_open', { school_id: 42, place: 'admissions' });
  });
});
