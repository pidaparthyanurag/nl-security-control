import { logger } from "../logger"
import { jest } from "@jest/globals"

describe("Logger", () => {
  let consoleLogSpy: jest.SpyInstance
  let consoleErrorSpy: jest.SpyInstance

  beforeEach(() => {
    consoleLogSpy = jest.spyOn(console, "log").mockImplementation()
    consoleErrorSpy = jest.spyOn(console, "error").mockImplementation()
  })

  afterEach(() => {
    consoleLogSpy.mockRestore()
    consoleErrorSpy.mockRestore()
  })

  it("should log info messages", () => {
    logger.info("Test message")
    expect(consoleLogSpy).toHaveBeenCalled()
  })

  it("should log error messages", () => {
    logger.error("Error message")
    expect(consoleErrorSpy).toHaveBeenCalled()
  })

  it("should mask PINs in logs", () => {
    logger.info("User PIN is 1234", { pin: "5678" })
    const logOutput = consoleLogSpy.mock.calls[0][0]
    const parsed = JSON.parse(logOutput)
    expect(parsed.pin).toBe("****")
  })

  it("should include correlation ID", () => {
    logger.info("Test", { correlationId: "test-123" })
    const logOutput = consoleLogSpy.mock.calls[0][0]
    const parsed = JSON.parse(logOutput)
    expect(parsed.correlationId).toBe("test-123")
  })
})
