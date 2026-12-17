import { validateCommitMessage } from './commitlint';

export const MIN_PR_BODY_LENGTH = 15;

const DISALLOWED_PR_PREFIXES = ['Merge ', 'fixup! ', 'squash! '] as const;

export function validatePrTitle(title: string): {
  valid: boolean;
  title: string;
  reason?: string;
} {
  const trimmed = title.trim();
  if (!trimmed) {
    return { valid: false, title: trimmed, reason: 'PR title is empty.' };
  }

  if (/\r|\n/.test(trimmed)) {
    return { valid: false, title: trimmed, reason: 'PR title must be a single line.' };
  }

  const disallowedPrefix = DISALLOWED_PR_PREFIXES.find((prefix) => trimmed.startsWith(prefix));
  if (disallowedPrefix) {
    return {
      valid: false,
      title: trimmed,
      reason: `PR title must not start with "${disallowedPrefix.trim()}". Use "<type>(<scope>): <description>".`,
    };
  }

  const res = validateCommitMessage(trimmed);
  if (!res.valid) {
    return { valid: false, title: trimmed, reason: res.reason };
  }

  return { valid: true, title: trimmed };
}

export function stripPrTemplateBoilerplate(body: string): string {
  const withoutComments = body.replace(/<!--[\s\S]*?-->/g, '');
  const lines = withoutComments.split(/\r?\n/);
  const meaningfulLines: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (/^\s*#{1,6}(?:\s+.*)?$/.test(line)) continue;
    if (/^\s*([-*_])\1{2,}\s*$/.test(line)) continue;
    if (/^\s*[-*+]\s+\[[ xX]\](?:\s+.*)?$/.test(line)) continue;

    const stripped = line.replace(/^\s*(?:[-*+]|>+)\s+/, '').trim();
    if (stripped) {
      meaningfulLines.push(stripped);
    }
  }

  return meaningfulLines.join(' ').replace(/\s+/g, ' ').trim();
}

export function validatePrBody(body: string): {
  valid: boolean;
  cleanedLength: number;
  reason?: string;
} {
  const cleaned = stripPrTemplateBoilerplate(body);
  const cleanedLength = cleaned.length;

  if (cleanedLength < MIN_PR_BODY_LENGTH) {
    return {
      valid: false,
      cleanedLength,
      reason: `PR description must contain at least ${MIN_PR_BODY_LENGTH} characters of author-written context beyond template headings/checklists (got ${cleanedLength}).`,
    };
  }

  return { valid: true, cleanedLength };
}

function readCliFlag(args: string[], flag: string): string | undefined {
  const idx = args.indexOf(flag);
  if (idx >= 0 && args[idx + 1] !== undefined) {
    return args[idx + 1];
  }
  return undefined;
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  const title = readCliFlag(args, '--title') ?? process.env.PR_TITLE ?? '';
  const body = readCliFlag(args, '--body') ?? process.env.PR_BODY ?? '';

  const titleRes = validatePrTitle(title);
  const bodyRes = validatePrBody(body);

  const failures: string[] = [];
  if (!titleRes.valid) {
    failures.push(`Invalid PR title: "${titleRes.title}"\n  ${titleRes.reason}`);
  }
  if (!bodyRes.valid) {
    failures.push(`Invalid PR description:\n  ${bodyRes.reason}`);
  }

  if (failures.length > 0) {
    for (const msg of failures) {
      console.error(msg);
    }
    if (!titleRes.valid) {
      console.error('Allowed PR title types: feat, fix, housekeep (scope is mandatory)');
      console.error('Examples:');
      console.error('  feat(themes): add solarized dusk palette');
      console.error('  fix(loader): resize spinner ring for brand alignment');
      console.error('  housekeep(ci): tighten PR checks and template');
    }
    process.exit(1);
  }

  console.log(
    `[pr-check] PR title and description passed (${bodyRes.cleanedLength} chars of description).`,
  );
}
