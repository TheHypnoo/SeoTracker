import { describe, expect, it } from 'vitest';

import { toAlertRuleUpdatePayload } from './site-settings-payloads';

describe(toAlertRuleUpdatePayload, () => {
  it('keeps only fields accepted by the regression alert update API', () => {
    expect(
      toAlertRuleUpdatePayload({
        id: 'rule-1',
        siteId: 'site-1',
        enabled: false,
        notifyOnScoreDrop: true,
        scoreDropThreshold: 7,
        notifyOnNewCriticalIssues: false,
        notifyOnIssueCountIncrease: true,
        createdAt: '2026-06-23T00:00:00.000Z',
        updatedAt: '2026-06-23T00:00:00.000Z',
      }),
    ).toStrictEqual({
      enabled: false,
      notifyOnScoreDrop: true,
      scoreDropThreshold: 7,
      notifyOnNewCriticalIssues: false,
      notifyOnIssueCountIncrease: true,
    });
  });
});
