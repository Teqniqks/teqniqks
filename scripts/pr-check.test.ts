import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, test } from 'bun:test';
import {
  MIN_PR_BODY_LENGTH,
  stripPrTemplateBoilerplate,
  validatePrBody,
  validatePrTitle,
} from './pr-check';

describe('validatePrTitle', () => {
  test('accepts conventional feat, fix, and housekeep titles with scope', () => {
    expect(validatePrTitle('feat(themes): add solarized dusk palette').valid).toBe(true);
    expect(validatePrTitle('fix(loader): center spinner ring').valid).toBe(true);
    expect(validatePrTitle('housekeep(ci): tighten PR check rules').valid).toBe(true);
  });

  test('allows Revert PR titles', () => {
    expect(validatePrTitle('Revert "feat(themes): add palette"').valid).toBe(true);
  });

  test('rejects Merge, fixup!, and squash! prefixes in PR titles', () => {
    expect(validatePrTitle('Merge pull request #12 from Teqniqks/feat').valid).toBe(false);
    expect(validatePrTitle('fixup! feat(themes): add palette').valid).toBe(false);
    expect(validatePrTitle('squash! fix(loader): resize ring').valid).toBe(false);
  });

  test('rejects empty, multiline, missing-scope, overlong, or period-ending titles', () => {
    expect(validatePrTitle('').valid).toBe(false);
    expect(validatePrTitle('   ').valid).toBe(false);
    expect(validatePrTitle('feat(ci): line one\nline two').valid).toBe(false);
    expect(validatePrTitle('feat: missing scope').valid).toBe(false);
    expect(validatePrTitle('chore(ci): disallowed type').valid).toBe(false);
    expect(validatePrTitle('fix(nav): trailing period.').valid).toBe(false);
    expect(validatePrTitle(`feat(scope): ${'a'.repeat(65)}`).valid).toBe(false);
  });
});

describe('validatePrBody', () => {
  test('rejects empty, whitespace-only, and HTML-comment-only bodies', () => {
    expect(validatePrBody('').valid).toBe(false);
    expect(validatePrBody('   \n\t  ').valid).toBe(false);
    expect(validatePrBody('<!-- Describe what changed -->').valid).toBe(false);
  });

  test('rejects headings-only and checked-boxes-only bodies', () => {
    const checkboxesOnly = [
      '## Summary',
      '---',
      '- [x] PR title and commits follow conventional format',
      '- [X] Formatting passes',
      '- [ ] Build passes',
    ].join('\n');

    expect(stripPrTemplateBoilerplate(checkboxesOnly)).toBe('');
    expect(validatePrBody(checkboxesOnly).valid).toBe(false);
  });

  test('rejects the untouched .github/pull_request_template.md file on disk', () => {
    const templatePath = path.resolve(import.meta.dir, '../.github/pull_request_template.md');
    const template = readFileSync(templatePath, 'utf8');
    const res = validatePrBody(template);
    expect(res.valid).toBe(false);
    expect(res.cleanedLength).toBe(0);
  });

  test('rejects descriptions shorter than MIN_PR_BODY_LENGTH after stripping boilerplate', () => {
    const shortBody = '## Summary\n\nFix typo';
    const res = validatePrBody(shortBody);
    expect(res.valid).toBe(false);
    expect(res.cleanedLength).toBeLessThan(MIN_PR_BODY_LENGTH);
  });

  test('accepts meaningful standalone and template-filled PR descriptions', () => {
    expect(validatePrBody('Tightens PR title and body validation in CI.').valid).toBe(true);

    const templatePath = path.resolve(import.meta.dir, '../.github/pull_request_template.md');
    const template = readFileSync(templatePath, 'utf8');
    const filled = template.replace(
      '## Summary',
      '## Summary\n\n- Added PR title and description validation via scripts/pr-check.ts (Closes #13).',
    );
    const res = validatePrBody(filled);
    expect(res.valid).toBe(true);
    expect(res.cleanedLength).toBeGreaterThanOrEqual(MIN_PR_BODY_LENGTH);
  });
});
