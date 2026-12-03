import { getUtcStringDate } from "tasks/task3";
import { setupMockDate, MockDateSetup } from "./testUtils";

describe("getUtcStringDate", () => {
  let mockDate: MockDateSetup;

  beforeEach(() => {
    mockDate = setupMockDate();
  });

  afterEach(() => {
    mockDate.reset();
  });

  it("uses the current time when no date is supplied", () => {
    mockDate.set({ offset: 0, isoDate: "2026-12-03T23:15:00Z" });
    expect(getUtcStringDate()).toBe("2026-12-03T23:15:00Z");
  });

  it("formats the current time in UTC when the local date is already tomorrow", () => {
    mockDate.set({ offset: 120, isoDate: "2026-12-03T23:15:00Z" });
    expect(getUtcStringDate()).toBe("2026-12-03T23:15:00Z");
  });

  it("formats a supplied midnight UTC date as an ISO 8601 string", () => {
    expect(getUtcStringDate(new Date("2026-12-03"))).toBe(
      "2026-12-03T00:00:00Z",
    );
  });

  it("omits milliseconds from the formatted date", () => {
    expect(getUtcStringDate(new Date("2026-12-03T02:30:45.987Z"))).toBe(
      "2026-12-03T02:30:45Z",
    );
  });

  it("converts a UTC+2 date to the previous day in UTC", () => {
    mockDate.set({ offset: 120 });
    const date = new Date("2026-12-03T00:30:00+02:00");

    expect(getUtcStringDate(date)).toBe("2026-12-02T22:30:00Z");
  });

  it("converts a UTC-1 date to the next day in UTC", () => {
    mockDate.set({ offset: -60 });
    const date = new Date("2026-12-03T23:30:00-01:00");

    expect(getUtcStringDate(date)).toBe("2026-12-32T0:30:00Z");
  });
});
