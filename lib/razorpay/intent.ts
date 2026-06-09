const PROGRAMS = {
  "48_day": {
    amount: 1999900,
    programName: "48-Day 1:1 Transformation Program",
  },
  group_monthly: {
    amount: 299900,
    programName: "Monthly Group Program",
  },
  inperson: {
    amount: 1999900,
    programName: "In-Person Intensive (Shivpuri)",
  },
  private_bundle: {
    amount: 499900,
    programName: "Private Sessions Bundle (5 sessions)",
  },
} as const;

export type ProgramKey = keyof typeof PROGRAMS;

export function detectPricingIntent(message: string): ProgramKey | null {
  const m = message.toLowerCase();
  if (m.match(/48.?day|transformation|19999|19,999/)) return "48_day";
  if (m.match(/group|community|monthly|batch/)) return "group_monthly";
  if (m.match(/in.?person|residential|shivpuri|camp/)) return "inperson";
  if (
    m.match(/private|personal|1.?on.?1|one.?on.?one/) &&
    m.match(/price|cost|fee|book|enroll/)
  ) {
    return "private_bundle";
  }
  return null;
}

export { PROGRAMS };
