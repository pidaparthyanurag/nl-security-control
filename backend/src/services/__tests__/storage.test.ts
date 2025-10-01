import { storage } from "../storage"
import type { User } from "../../types"

describe("Storage", () => {
  beforeEach(() => {
    // Clear storage
    storage.disarmSystem()
    const users = storage.listUsers()
    users.forEach((user) => storage.removeUser({ name: user.name }))
  })

  describe("User operations", () => {
    const testUser: User = {
      name: "John",
      pin: "1234",
      startTime: null,
      endTime: null,
      permissions: ["arm", "disarm"],
      createdAt: new Date().toISOString(),
    }

    it("should add a user", () => {
      storage.addUser(testUser)
      const user = storage.getUser("John")
      expect(user).toBeDefined()
      expect(user?.name).toBe("John")
    })

    it("should be case-insensitive for user names", () => {
      storage.addUser(testUser)
      const user = storage.getUser("john")
      expect(user).toBeDefined()
    })

    it("should get user by PIN", () => {
      storage.addUser(testUser)
      const user = storage.getUserByPin("1234")
      expect(user).toBeDefined()
      expect(user?.name).toBe("John")
    })

    it("should remove user by name", () => {
      storage.addUser(testUser)
      const removed = storage.removeUser({ name: "John" })
      expect(removed).toBe(true)
      expect(storage.getUser("John")).toBeUndefined()
    })

    it("should remove user by PIN", () => {
      storage.addUser(testUser)
      const removed = storage.removeUser({ pin: "1234" })
      expect(removed).toBe(true)
      expect(storage.getUserByPin("1234")).toBeUndefined()
    })

    it("should list all users", () => {
      storage.addUser(testUser)
      storage.addUser({ ...testUser, name: "Jane", pin: "5678" })
      const users = storage.listUsers()
      expect(users).toHaveLength(2)
    })
  })

  describe("System state operations", () => {
    it("should arm the system", () => {
      storage.armSystem("away")
      const state = storage.getSystemState()
      expect(state.armed).toBe(true)
      expect(state.mode).toBe("away")
    })

    it("should disarm the system", () => {
      storage.armSystem("away")
      storage.disarmSystem()
      const state = storage.getSystemState()
      expect(state.armed).toBe(false)
      expect(state.mode).toBeNull()
    })

    it("should update lastUpdated timestamp", () => {
      const before = new Date()
      storage.armSystem("away")
      const state = storage.getSystemState()
      const timestamp = new Date(state.lastUpdated)
      expect(timestamp.getTime()).toBeGreaterThanOrEqual(before.getTime())
    })
  })
})
