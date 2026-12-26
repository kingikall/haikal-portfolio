import "server-only";

// Local rolling window. A restart or a second process has its own counters.
const attempts: { account: string; at: number }[] = [];
export function reserveLogin(account: string) {
  const now = Date.now();
  while (attempts.length && attempts[0].at <= now - 60000) attempts.shift();
  const key = account.trim().toLowerCase();
  if (
    attempts.length >= 30 ||
    attempts.filter((a) => a.account === key).length >= 5
  )
    return false;
  attempts.push({ account: key, at: now });
  return true;
}
