import { nlpService } from "../nlp"

describe("NLPService", () => {
  describe("ARM_SYSTEM intent", () => {
    it("should recognize 'arm the system'", () => {
      const result = nlpService.parseCommand("arm the system")
      expect(result.intent).toBe("ARM_SYSTEM")
      expect(result.entities.mode).toBe("away")
      expect(result.confidence).toBeGreaterThan(0.5)
    })

    it("should recognize 'activate alarm'", () => {
      const result = nlpService.parseCommand("please activate the alarm")
      expect(result.intent).toBe("ARM_SYSTEM")
    })

    it("should extract mode from command", () => {
      const result = nlpService.parseCommand("arm the system in stay mode")
      expect(result.intent).toBe("ARM_SYSTEM")
      expect(result.entities.mode).toBe("stay")
    })

    it("should default to away mode", () => {
      const result = nlpService.parseCommand("lock it down")
      expect(result.intent).toBe("ARM_SYSTEM")
      expect(result.entities.mode).toBe("away")
    })
  })

  describe("DISARM_SYSTEM intent", () => {
    it("should recognize 'disarm the system'", () => {
      const result = nlpService.parseCommand("disarm the system")
      expect(result.intent).toBe("DISARM_SYSTEM")
    })

    it("should recognize 'turn off the alarm'", () => {
      const result = nlpService.parseCommand("turn off the alarm now")
      expect(result.intent).toBe("DISARM_SYSTEM")
    })

    it("should recognize creative commands", () => {
      const result = nlpService.parseCommand("sesame open")
      expect(result.intent).toBe("DISARM_SYSTEM")
    })
  })

  describe("ADD_USER intent", () => {
    it("should extract name and PIN", () => {
      const result = nlpService.parseCommand("add user John with pin 4321")
      expect(result.intent).toBe("ADD_USER")
      expect(result.entities.name).toBe("John")
      expect(result.entities.pin).toBe("4321")
    })

    it("should handle complex user addition", () => {
      const result = nlpService.parseCommand("add a temporary user Sarah, pin 5678 from today 5pm to Sunday 10am")
      expect(result.intent).toBe("ADD_USER")
      expect(result.entities.name).toBe("Sarah")
      expect(result.entities.pin).toBe("5678")
      expect(result.entities.temporary).toBe(true)
    })

    it("should handle mother-in-law scenario", () => {
      const result = nlpService.parseCommand(
        "My mother-in-law is coming to stay for the weekend, make sure she can arm and disarm our system using passcode 1234",
      )
      expect(result.intent).toBe("ADD_USER")
      expect(result.entities.pin).toBe("1234")
    })
  })

  describe("REMOVE_USER intent", () => {
    it("should extract user name", () => {
      const result = nlpService.parseCommand("remove user John")
      expect(result.intent).toBe("REMOVE_USER")
      expect(result.entities.name).toBe("John")
    })
  })

  describe("LIST_USERS intent", () => {
    it("should recognize list command", () => {
      const result = nlpService.parseCommand("show me all users")
      expect(result.intent).toBe("LIST_USERS")
    })

    it("should recognize variations", () => {
      const result = nlpService.parseCommand("list users")
      expect(result.intent).toBe("LIST_USERS")
    })
  })

  describe("UNKNOWN intent", () => {
    it("should return UNKNOWN for unrecognized commands", () => {
      const result = nlpService.parseCommand("make me a sandwich")
      expect(result.intent).toBe("UNKNOWN")
      expect(result.confidence).toBe(0)
    })
  })
})
