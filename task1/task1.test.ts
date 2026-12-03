import { validateUserName } from "tasks/task1/index";
import { fetchIsUserNameAvailable } from "tasks/task1/fetchIsUserNameValid";

const USERNAME_DATABASE = ["user1", "user2", "user3"];

jest.mock("tasks/task1/fetchIsUserNameValid", () => ({
  fetchIsUserNameAvailable: jest.fn(async (userName: string) => {
    return !USERNAME_DATABASE.includes(userName);
  }),
}));

beforeEach(() => {
  jest.clearAllMocks();
});

describe("task2", () => {
  it("returns false if name has length less than 3 symbols", async () => {
    expect(await validateUserName("ca")).toBe(false);
    expect(fetchIsUserNameAvailable).not.toHaveBeenCalled();
  });

  it("returns false if name contains non alphanumeric character", async () => {
    expect(await validateUserName("cat.dogs")).toBe(false);
    expect(fetchIsUserNameAvailable).not.toHaveBeenCalled();
  });

  it("returns false if name contains spaces", async () => {
    expect(await validateUserName("cat and dogs")).toBe(false);
    expect(fetchIsUserNameAvailable).not.toHaveBeenCalled();
  });

  it("returns false if name starts with number", async () => {
    expect(await validateUserName("2cat")).toBe(false);
    expect(fetchIsUserNameAvailable).not.toHaveBeenCalled();
  });

  it("returns false if username is not unique", async () => {
    expect(await validateUserName("user1")).toBe(false);
    expect(fetchIsUserNameAvailable).toHaveBeenCalled();
  });

  it("returns false if fetchIsUserNameAvailable throws an error", async () => {
    jest
      .mocked(fetchIsUserNameAvailable)
      .mockRejectedValueOnce(new Error("Some error"));
    expect(await validateUserName("user123")).toBe(false);
    expect(fetchIsUserNameAvailable).toHaveBeenCalled();
  });

  it("returns true for unique valid name", async () => {
    expect(await validateUserName("d0g")).toBe(true);
    expect(fetchIsUserNameAvailable).toHaveBeenCalled();
  });
});
