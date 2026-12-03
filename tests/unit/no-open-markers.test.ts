import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Guard against shipping visible <Todo> markers (they render as red
 * <mark data-todo> text on public pages) beyond the ones that are known and
 * waiting on a decision.
 *
 * KNOWN_OPEN lists the markers that still exist on purpose, as file -> count.
 * It must only ever shrink: fill a marker, then lower its count here. Adding a
 * new <Todo> to a route, or raising a count, fails this test.
 *
 * None open since 2026-11-30: the last four were filled from her earlier answers.
 */
const KNOWN_OPEN: Record<string, number> = {};

function walk(dir: string): string[] {
	return readdirSync(dir).flatMap((name) => {
		const p = join(dir, name);
		return statSync(p).isDirectory() ? walk(p) : [p];
	});
}

describe('open <Todo> markers on routes', () => {
	const counts: Record<string, number> = {};
	for (const file of walk('src/routes').filter((f) => f.endsWith('.svelte'))) {
		// Strip /* */ comments (script docs mention <Todo>) before counting.
		const src = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
		const n = (src.match(/<Todo[\s>]/g) ?? []).length;
		if (n > 0) counts[file] = n;
	}

	it('only the known open markers remain', () => {
		expect(counts).toEqual(KNOWN_OPEN);
	});
});
