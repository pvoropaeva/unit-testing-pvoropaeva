import { QuantityValidator } from "tasks/task2";

describe("QuantityValidator", () => {
  it("accepts a quantity below the threshold", () => {
    const quantityValidator = new QuantityValidator(5, 10);

    expect(quantityValidator.validate(4)).toEqual({
      isValid: true,
      error: null,
    });
  });

  it("rejects a quantity at the threshold that is not divisible by the package size", () => {
    const quantityValidator = new QuantityValidator(5, 10);

    expect(quantityValidator.validate(5)).toEqual({
      isValid: false,
      error: "Quantity should be divisible by 10",
    });
  });

  it("accepts a quantity above the threshold that is divisible by the package size", () => {
    const quantityValidator = new QuantityValidator(5, 10);

    expect(quantityValidator.validate(20)).toEqual({
      isValid: true,
      error: null,
    });
  });

  it("rejects a quantity above the threshold that cannot fill one package", () => {
    const quantityValidator = new QuantityValidator(5, 10);

    expect(quantityValidator.validate(8)).toEqual({
      isValid: false,
      error: "Quantity should be divisible by 10",
    });
  });

  it("rejects a quantity above the threshold that would leave a partial package", () => {
    const quantityValidator = new QuantityValidator(5, 10);

    expect(quantityValidator.validate(23)).toEqual({
      isValid: false,
      error: "Quantity should be divisible by 10",
    });
  });

  it("rejects a quantity of zero", () => {
    const quantityValidator = new QuantityValidator(5, 10);

    expect(quantityValidator.validate(0).isValid).toBe(false);
  });

  it("rejects a negative quantity", () => {
    const quantityValidator = new QuantityValidator(5, 10);

    expect(quantityValidator.validate(-2).isValid).toBe(false);
  });

  it("accepts a threshold of zero", () => {
    expect(() => new QuantityValidator(0, 10)).not.toThrow();
  });

  it("throws if the threshold is negative", () => {
    expect(() => {
      new QuantityValidator(-5, 10);
    }).toThrow();
  });

  it("throws if the package size is zero", () => {
    expect(() => {
      new QuantityValidator(5, 0);
    }).toThrow();
  });

  it("throws if the package size is negative", () => {
    expect(() => {
      new QuantityValidator(5, -5);
    }).toThrow();
  });
});
