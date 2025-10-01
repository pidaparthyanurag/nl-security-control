import type { User, SystemState } from "../types"

class Storage {
  private users: Map<string, User> = new Map()
  private systemState: SystemState = {
    armed: false,
    mode: null,
    lastUpdated: new Date().toISOString(),
  }

  // User operations
  addUser(user: User): void {
    this.users.set(user.name.toLowerCase(), user)
  }

  removeUser(identifier: { name?: string; pin?: string }): boolean {
    if (identifier.name) {
      return this.users.delete(identifier.name.toLowerCase())
    }

    if (identifier.pin) {
      for (const [name, user] of this.users.entries()) {
        if (user.pin === identifier.pin) {
          this.users.delete(name)
          return true
        }
      }
    }

    return false
  }

  getUser(name: string): User | undefined {
    return this.users.get(name.toLowerCase())
  }

  getUserByPin(pin: string): User | undefined {
    for (const user of this.users.values()) {
      if (user.pin === pin) {
        return user
      }
    }
    return undefined
  }

  listUsers(): User[] {
    return Array.from(this.users.values())
  }

  // System state operations
  getSystemState(): SystemState {
    return { ...this.systemState }
  }

  armSystem(mode: "away" | "home" | "stay"): void {
    this.systemState = {
      armed: true,
      mode,
      lastUpdated: new Date().toISOString(),
    }
  }

  disarmSystem(): void {
    this.systemState = {
      armed: false,
      mode: null,
      lastUpdated: new Date().toISOString(),
    }
  }
}

export const storage = new Storage()
