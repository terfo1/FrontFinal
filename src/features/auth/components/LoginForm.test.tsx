import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginForm } from "./LoginForm";

describe("LoginForm", () => {
  it("shows validation error when username is empty", async () => {
    render(<LoginForm loading={false} onSubmit={vi.fn()} />);

    await userEvent.click(screen.getByRole("button", { name: "Sign in" }));

    expect(screen.getByText("Username is required.")).toBeInTheDocument();
  });

  it("submits normalized username", async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<LoginForm loading={false} onSubmit={onSubmit} />);

    await userEvent.type(screen.getByLabelText("Username"), "  Manager  ");
    await userEvent.click(screen.getByRole("button", { name: "Sign in" }));

    expect(onSubmit).toHaveBeenCalledWith("manager");
  });
});
