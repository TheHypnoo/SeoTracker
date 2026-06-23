export type AlertRuleUpdatePayload = {
  enabled: boolean;
  notifyOnScoreDrop: boolean;
  scoreDropThreshold: number;
  notifyOnNewCriticalIssues: boolean;
  notifyOnIssueCountIncrease: boolean;
};

export function toAlertRuleUpdatePayload(
  rule: AlertRuleUpdatePayload & Record<string, unknown>,
): AlertRuleUpdatePayload {
  return {
    enabled: rule.enabled,
    notifyOnScoreDrop: rule.notifyOnScoreDrop,
    scoreDropThreshold: rule.scoreDropThreshold,
    notifyOnNewCriticalIssues: rule.notifyOnNewCriticalIssues,
    notifyOnIssueCountIncrease: rule.notifyOnIssueCountIncrease,
  };
}
