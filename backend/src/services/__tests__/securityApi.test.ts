import { securityApiService } from "../securityApi"
import { storage } from "../storage"
import { AppError } from "../../middleware/errorHandler"

describe("SecurityApiService", () => {
  beforeEach(() => {
    // Clear storage before each test
    storage.disarmSystem()
    const users = storage.listUsers()
    users.forEach((user) => storage.removeUser({ name: user.name }))
  })

  describe("armSystem", () => {
    it("should arm the system in away mode", () => {
      const result = securityApiService.armSystem("away")
      expect(result.success).toBe(true)
      expect(result.data.armed).toBe(true)
      expect(result.data.mode).toBe("away")
    })

    it("should arm the system in stay mode", () => {
      const result = securityApiService.armSystem("stay")
      expect(result.data.mode).toBe("stay")
    })
  })

  describe("disarmSystem", () => {
    it("should disarm the system", () => {
      securityApiService.armSystem("away")
      const result = securityApiService.disarmSystem()
      expect(result.success).toBe(true)
      expect(result.data.armed).toBe(false)
    })
  })

  describe("addUser", () => {
    it("should add a user with valid data", () => {
      const result = securityApiService.addUser({
        name: "John",
        pin: "1234",
      })
      expect(result.success).toBe(true)
      expect(result.data.user.name).toBe("John")
      expect(result.data.user.pin).toBe("****")
    })

    it("should throw error for missing name", () => {
      expect(() => {
        securityApiService.addUser({ pin: "1234" })
      }).toThrow(AppError)
    })

    it("should throw error for invalid PIN", () => {
      expect(() => {
        securityApiService.addUser({ name: "John", pin: "123" })
      }).toThrow(AppError)
    })

    it("should throw error for duplicate user", () => {
      securityApiService.addUser({ name: "John", pin: "1234" })
      expect(() => {
        securityApiService.addUser({ name: "John", pin: "5678" })
      }).toThrow(AppError)
    })

    it("should throw error for duplicate PIN", () => {
      securityApiService.addUser({ name: "John", pin: "1234" })
      expect(() => {
        securityApiService.addUser({ name: "Jane", pin: "1234" })
      }).toThrow(AppError)
    })
  })

  describe("removeUser", () => {
    beforeEach(() => {
      securityApiService.addUser({ name: "John", pin: "1234" })
    })

    it("should remove user by name", () => {
      const result = securityApiService.removeUser({ name: "John" })
      expect(result.success).toBe(true)
    })

    it("should remove user by PIN", () => {
      const result = securityApiService.removeUser({ pin: "1234" })
      expect(result.success).toBe(true)
    })

    it("should throw error for non-existent user", () => {
      expect(() => {
        securityApiService.removeUser({ name: "Jane" })
      }).toThrow(AppError)
    })

    it("should throw error when no identifier provided", () => {
      expect(() => {
        securityApiService.removeUser({})
      }).toThrow(AppError)
    })
  })

  describe("listUsers", () => {
    it("should return empty list initially", () => {
      const result = securityApiService.listUsers()
      expect(result.success).toBe(true)
      expect(result.data.users).toHaveLength(0)
    })

    it("should list all users with masked PINs", () => {
      securityApiService.addUser({ name: "John", pin: "1234" })
      securityApiService.addUser({ name: "Jane", pin: "5678" })

      const result = securityApiService.listUsers()
      expect(result.data.users).toHaveLength(2)
      expect(result.data.users[0].pin).toBe("****")
      expect(result.data.users[1].pin).toBe("****")
    })
  })
})
