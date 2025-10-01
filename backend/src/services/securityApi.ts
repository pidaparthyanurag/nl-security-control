import { storage } from "./storage"
import type { User } from "../types"
import { AppError } from "../middleware/errorHandler"
import { logger } from "../utils/logger"

export class SecurityApiService {
  armSystem(mode: "away" | "home" | "stay" = "away") {
    logger.info("Arming system", { mode })
    storage.armSystem(mode)

    return {
      success: true,
      data: {
        armed: true,
        mode,
        message: `System armed in ${mode} mode`,
      },
    }
  }

  disarmSystem() {
    logger.info("Disarming system")
    storage.disarmSystem()

    return {
      success: true,
      data: {
        armed: false,
        message: "System disarmed",
      },
    }
  }

  addUser(userData: {
    name?: string
    pin?: string
    startTime?: string | null
    endTime?: string | null
    permissions?: ("arm" | "disarm")[]
  }) {
    if (!userData.name) {
      throw new AppError(400, "User name is required")
    }

    if (!userData.pin || !/^\d{4}$/.test(userData.pin)) {
      throw new AppError(400, "Valid 4-digit PIN is required")
    }

    // Check if user already exists
    if (storage.getUser(userData.name)) {
      throw new AppError(409, `User ${userData.name} already exists`)
    }

    // Check if PIN is already in use
    if (storage.getUserByPin(userData.pin)) {
      throw new AppError(409, "PIN already in use")
    }

    const user: User = {
      name: userData.name,
      pin: userData.pin,
      startTime: userData.startTime || null,
      endTime: userData.endTime || null,
      permissions: userData.permissions || ["arm", "disarm"],
      createdAt: new Date().toISOString(),
    }

    storage.addUser(user)
    logger.info("User added", { name: user.name })

    return {
      success: true,
      data: {
        user: this.maskPin(user),
        message: `User ${user.name} added successfully`,
      },
    }
  }

  removeUser(identifier: { name?: string; pin?: string }) {
    if (!identifier.name && !identifier.pin) {
      throw new AppError(400, "User name or PIN is required")
    }

    const removed = storage.removeUser(identifier)

    if (!removed) {
      throw new AppError(404, "User not found")
    }

    logger.info("User removed", { identifier })

    return {
      success: true,
      data: {
        message: "User removed successfully",
      },
    }
  }

  listUsers() {
    const users = storage.listUsers()
    const maskedUsers = users.map((user) => this.maskPin(user))

    logger.info("Listing users", { count: users.length })

    return {
      success: true,
      data: {
        users: maskedUsers,
        count: maskedUsers.length,
      },
    }
  }

  private maskPin(user: User): Omit<User, "pin"> & { pin: string } {
    return {
      ...user,
      pin: "****",
    }
  }
}

export const securityApiService = new SecurityApiService()
