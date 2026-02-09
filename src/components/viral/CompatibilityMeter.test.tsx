import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { CompatibilityMeter } from "./CompatibilityMeter";

// Mock canvas-confetti
vi.mock("canvas-confetti", () => ({
  default: vi.fn(),
}));

describe("CompatibilityMeter", () => {
  it("should show error when invalid name is entered", async () => {
    render(<CompatibilityMeter />);

    const input1 = screen.getByPlaceholderText("Her Name");
    const input2 = screen.getByPlaceholderText("His Name");
    const button = screen.getByText("Check Love Compatibility");

    // Enter name with number
    fireEvent.change(input1, { target: { value: "Jane123" } });
    fireEvent.change(input2, { target: { value: "John" } });

    fireEvent.click(button);

    expect(screen.getByText("Numbers are not allowed")).toBeInTheDocument();
  });

  it("should show error for special characters", async () => {
    render(<CompatibilityMeter />);

    const input1 = screen.getByPlaceholderText("Her Name");
    const button = screen.getByText("Check Love Compatibility");

    fireEvent.change(input1, { target: { value: "Jane!" } });
    fireEvent.click(button);

    expect(
      screen.getByText("Special characters are not allowed"),
    ).toBeInTheDocument();
  });

  it("should show error for empty input", async () => {
    render(<CompatibilityMeter />);

    const button = screen.getByText("Check Love Compatibility");
    fireEvent.click(button);

    expect(screen.getAllByText("Selection cannot be empty")).toHaveLength(2);
  });
});
