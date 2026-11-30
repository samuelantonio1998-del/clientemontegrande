import { describe, expect, it } from "vitest";
import { canRedeemBuffet, pointsAfterBuffet } from "../../supabase/functions/_shared/buffet-rules";

describe("buffet redemption", () => {
  it("allows a later visit without an intervening paid meal", () => {
    expect(canRedeemBuffet("2026-11-04T13:55:06Z", new Date("2026-11-26T16:58:19Z"))).toBe(true);
  });
  it("rejects redemption on the earning day", () => {
    expect(canRedeemBuffet("2026-11-04T13:55:06Z", new Date("2026-11-04T23:59:59Z"))).toBe(false);
  });
  it("allows redemption from the next Lisbon calendar day, not after 24 hours", () => {
    expect(canRedeemBuffet("2026-11-04T23:59:59Z", new Date("2026-11-05T00:00:00Z"))).toBe(true);
  });
  it("uses Lisbon dates during daylight saving time", () => {
    expect(canRedeemBuffet("2026-07-01T23:30:00Z", new Date("2026-07-02T12:00:00Z"))).toBe(false);
  });
  it("preserves eligibility for legacy benefits without an earning date", () => {
    expect(canRedeemBuffet(null)).toBe(true);
  });
  it("deducts exactly 200 points when the balance is at least 200", () => {
    expect(pointsAfterBuffet(200)).toBe(0);
    expect(pointsAfterBuffet(210)).toBe(10);
    expect(pointsAfterBuffet(202.5)).toBe(2.5);
  });
  it("leaves balances below 200 unchanged", () => {
    expect(pointsAfterBuffet(160)).toBe(160);
  });
});