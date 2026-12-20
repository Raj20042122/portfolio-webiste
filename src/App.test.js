import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders hero greeting for Raj", () => {
  render(<App />);
  const heading = screen.getByRole("heading", { name: /Hi, I'm Raj/i });
  expect(heading).toBeInTheDocument();
});
