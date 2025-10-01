import { render, screen, fireEvent } from "@testing-library/react"
import { ExampleCommands } from "../example-commands"
import { jest } from "@jest/globals"

describe("ExampleCommands", () => {
  it("should render example commands", () => {
    const onExampleClick = jest.fn()
    render(<ExampleCommands onExampleClick={onExampleClick} />)

    expect(screen.getByText("arm the system")).toBeInTheDocument()
    expect(screen.getByText("disarm the system")).toBeInTheDocument()
  })

  it("should call onExampleClick when example is clicked", () => {
    const onExampleClick = jest.fn()
    render(<ExampleCommands onExampleClick={onExampleClick} />)

    const example = screen.getByText("arm the system")
    fireEvent.click(example)

    expect(onExampleClick).toHaveBeenCalledWith("arm the system")
  })
})
