import request from "supertest"
import express from "express"
import { nlRouter } from "../nl"
import { errorHandler } from "../../middleware/errorHandler"
import { storage } from "../../services/storage"

const app = express()
app.use(express.json())
app.use("/nl", nlRouter)
app.use(errorHandler)

describe("NL Routes", () => {
  beforeEach(() => {
    storage.disarmSystem()
    const users = storage.listUsers()
    users.forEach((user) => storage.removeUser({ name: user.name }))
  })

  describe("POST /nl/execute", () => {
    it("should execute arm command", async () => {
      const response = await request(app).post("/nl/execute").send({
        text: "arm the system",
      })

      expect(response.status).toBe(200)
      expect(response.body.interpretation.intent).toBe("ARM_SYSTEM")
      expect(response.body.result.success).toBe(true)
    })

    it("should execute disarm command", async () => {
      const response = await request(app).post("/nl/execute").send({
        text: "turn off the alarm",
      })

      expect(response.status).toBe(200)
      expect(response.body.interpretation.intent).toBe("DISARM_SYSTEM")
    })

    it("should execute add user command", async () => {
      const response = await request(app).post("/nl/execute").send({
        text: "add user John with pin 1234",
      })

      expect(response.status).toBe(200)
      expect(response.body.interpretation.intent).toBe("ADD_USER")
      expect(response.body.result.success).toBe(true)
    })

    it("should handle complex mother-in-law scenario", async () => {
      const response = await request(app).post("/nl/execute").send({
        text: "My mother-in-law is coming to stay for the weekend, make sure she can arm and disarm our system using passcode 1234",
      })

      expect(response.status).toBe(200)
      expect(response.body.interpretation.intent).toBe("ADD_USER")
      expect(response.body.result.success).toBe(true)
    })

    it("should return 400 for missing text", async () => {
      const response = await request(app).post("/nl/execute").send({})

      expect(response.status).toBe(400)
    })

    it("should return 400 for unknown command", async () => {
      const response = await request(app).post("/nl/execute").send({
        text: "make me a sandwich",
      })

      expect(response.status).toBe(400)
      expect(response.body.result.success).toBe(false)
    })
  })
})
