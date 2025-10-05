import Counter from "./Counter";
import React from "react";
import ReactDOM from "react-dom";
import { fireEvent, render, screen } from "@testing-library/react";

import "@testing-library/jest-dom";
import TestRenderer, { act } from "react-test-renderer";
import MyComponent from "./TestComp";

function sum(a, b) {
  return a + b;
}
test("adds 1 + 2 to equal 3", () => {
  expect(sum(1, 2)).toBe(3);
});

describe("Counter", () => {
  test("Renders Counter component Correctly", () => {
    const mockRef = { current: null };
    render(<Counter initialCount={0} />);
    const incrementButton = screen.getByText(/Increment Button/i);
    expect(incrementButton).toBeInTheDocument();
  });
  it("Snapshot Matches", async () => {
    let testRenderer;
    await act(() => {
      testRenderer = TestRenderer.create(<MyComponent />);
    });
    const tree = testRenderer.toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("increments count on button click", async () => {
    render(<Counter initialCount={0} />);
    const incrementButton = screen.getByText(/Increment Button/i);
    const countDisplay = screen.getByTestId("count-display");

    fireEvent.click(incrementButton);
    fireEvent.click(incrementButton);

    expect(countDisplay.textContent).toBe("Count: 2");
  });
});
