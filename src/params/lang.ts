import type { ParamMatcher } from '@sveltejs/kit';

/** The optional first URL segment: only `en`. Dutch has no prefix. */
export const match: ParamMatcher = (param) => param === 'en';
