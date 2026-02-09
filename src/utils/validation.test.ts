import { describe, it, expect } from "vitest";
import { validateTextField } from "./validation";

describe("validateTextField", () => {
  it("should return valid for correct input", () => {
    const result = validateTextField("John Doe");
    expect(result.isValid).toBe(true);
  });

  it("should return error for empty input", () => {
    const result = validateTextField("");
    expect(result.isValid).toBe(false);
    expect(result.message).toBe("Selection cannot be empty");
  });

  it("should return error if it contains numbers", () => {
    const result = validateTextField("John123");
    expect(result.isValid).toBe(false);
    expect(result.message).toBe("Numbers are not allowed");
  });

  it("should return error if it contains special characters", () => {
    const result = validateTextField("John@Doe");
    expect(result.isValid).toBe(false);
    expect(result.message).toBe("Special characters are not allowed");
  });

  it("should return error if shorter than min length", () => {
    const result = validateTextField("J", 3, 10);
    expect(result.isValid).toBe(false);
    expect(result.message).toBe("Minimum 3 characters required");
  });

  it("should return error if longer than max length", () => {
    const result = validateTextField("Johnathan Doe", 3, 10);
    expect(result.isValid).toBe(false);
    expect(result.message).toBe("Maximum 10 characters allowed");
  });

  it("should allow spaces in the name", () => {
    const result = validateTextField("Anne Marie");
    expect(result.isValid).toBe(true);
  });
});
