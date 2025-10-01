"use client"

import { render, screen, fireEvent, jest } from "@testing-library/react"
import { CommandInput } from "../command-input"

describe("CommandInput", () => {
  it("should render input and button", () => {
    const onSubmit = jest.fn()
    render(<CommandInput onSubmit={onSubmit} isLoading={false} />)

    expect(screen.getByPlaceholderText(/Type your command/i)).toBeInTheDocument()
    expect(screen.getByText(/Execute Command/i)).toBeInTheDocument()
  })

  it("should call onSubmit when form is submitted", () => {
    const onSubmit = jest.fn()
    render(<CommandInput onSubmit={onSubmit} isLoading={false} />)

    const input = screen.getByPlaceholderText(/Type your command/i)
    const button = screen.getByText(/Execute Command/i)

    fireEvent.change(input, { target: { value: "arm the system" } })
    fireEvent.click(button)

    expect(onSubmit).toHaveBeenCalledWith("arm the system")
  })

  it("should clear input after submission", () => {
    const onSubmit = jest.fn()
    render(<CommandInput onSubmit={onSubmit} isLoading={false} />)

    const input = screen.getByPlaceholderText(/Type your command/i) as HTMLTextAreaElement
    const button = screen.getByText(/Execute Command/i)

    fireEvent.change(input, { target: { value: "arm the system" } })
    fireEvent.click(button)

    expect(input.value).toBe("")
  })

  it("should disable button when loading", () => {
    const onSubmit = jest.fn()
    render(<CommandInput onSubmit={onSubmit} isLoading={true} />)

    const button = screen.getByText(/Processing/i)
    expect(button).toBeDisabled()
  })

  it("should not submit empty commands", () => {
    const onSubmit = jest.fn()
    render(<CommandInput onSubmit={onSubmit} isLoading={false} />)

    const button = screen.getByText(/Execute Command/i)
    fireEvent.click(button)

    expect(onSubmit).not.toHaveBeenCalled()
  })
})
