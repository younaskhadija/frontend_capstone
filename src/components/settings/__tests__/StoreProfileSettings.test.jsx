import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import StoreProfileSettings from "../StoreProfileSettings";

function fillValidForm({ minimumOrderQuantity = "1" } = {}) {
  fireEvent.change(screen.getByLabelText(/store name/i), {
    target: { value: "Acme Supply" },
  });
  fireEvent.change(screen.getByLabelText(/tax id/i), {
    target: { value: "AB12CD34" },
  });
  fireEvent.change(screen.getByLabelText(/minimum order quantity/i), {
    target: { value: minimumOrderQuantity },
  });
  fireEvent.change(screen.getByLabelText(/primary category/i), {
    target: { value: "Electronics" },
  });
}

describe("StoreProfileSettings", () => {
  it("submits validated store profile values", () => {
    const onSubmit = vi.fn();
    render(<StoreProfileSettings onSubmit={onSubmit} />);

    fillValidForm({ minimumOrderQuantity: "25" });
    fireEvent.click(screen.getByRole("button", { name: /save store profile/i }));

    expect(onSubmit).toHaveBeenCalledWith({
      storeName: "Acme Supply",
      taxId: "AB12CD34",
      minimumOrderQuantity: 25,
      primaryCategory: "Electronics",
    });
  });

  it("shows an accessible error and prevents submission for an invalid tax ID", () => {
    const onSubmit = vi.fn();
    render(<StoreProfileSettings onSubmit={onSubmit} />);

    fillValidForm();
    fireEvent.change(screen.getByLabelText(/tax id/i), {
      target: { value: "invalid-id" },
    });
    fireEvent.click(screen.getByRole("button", { name: /save store profile/i }));

    const taxId = screen.getByLabelText(/tax id/i);
    expect(screen.getByRole("alert").textContent).toMatch(/8 to 12 uppercase/i);
    expect(taxId.getAttribute("aria-describedby")).toBe("tax-id-error");
    expect(taxId.getAttribute("aria-invalid")).toBe("true");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it.each([
    ["1", true],
    ["0", false],
    ["1.5", false],
  ])("validates MOQ boundary value %s", (minimumOrderQuantity, isValid) => {
    const onSubmit = vi.fn();
    render(<StoreProfileSettings onSubmit={onSubmit} />);

    fillValidForm({ minimumOrderQuantity });
    fireEvent.click(screen.getByRole("button", { name: /save store profile/i }));

    if (isValid) {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    } else {
      expect(
        screen.getByText(/minimum order quantity must be a whole number/i),
      ).not.toBeNull();
      expect(onSubmit).not.toHaveBeenCalled();
    }
  });
});
