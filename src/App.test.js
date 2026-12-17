import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the current positioning and selected systems", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", {
      name: /I build systems that remove operational friction/i,
    })
  ).toBeInTheDocument();
  expect(screen.getByText(/RemanejaSUS/i)).toBeInTheDocument();
  expect(screen.getByText(/SIGTAP Procedures Panel 2.0/i)).toBeInTheDocument();
});
