import request from "supertest"
import express from "express"
import { apiRouter } from "../api"
import { errorHandler } from "../../middleware/errorHandler"
import { storage } from "../../services/storage"

const app = express()
app.use(express.json())
app.use("/api", apiRouter)
app.use(errorHandler)

describe("API Routes", () => {
  beforeEach(() => {
    storage.disarmSystem()
    const users = storage.listUsers()
    users.forEach((user) => storage.removeUser({ name: user.name }))
  })

  describe("POST /api/arm-system", () => {
    it("should arm the system", async () => {
      const response = await request(app).post("/api/arm-system").send({ mode: "away" })

      expect(response.status).toBe(200)
      expect(response.body.success).toBe(true)
      expect(response.body.data.armed).toBe(true)
    })

    it("should reject invalid mode", async () => {
      const response = await request(app).post("/api/arm-system").send({ mode: "invalid" })

      expect(response.status).toBe(400)
    })
  })

  describe("POST /api/disarm-system", () => {
    it("should disarm the system", async () => {
      const response = await request(app).post("/api/disarm-system").send({})

      expect(response.status).toBe(200)
      expect(response.body.success).toBe(true)
      expect(response.body.data.armed).toBe(false)
    })
  })

  describe("POST /api/add-user", () => {
    it("should add a user", async () => {
      const response = await request(app).post("/api/add-user").send({
        name: "John",
        pin: "1234",
      })

      expect(response.status).toBe(200)
      expect(response.body.success).toBe(true)
      expect(response.body.data.user.name).toBe("John")
    })

    it("should return 400 for missing name", async () => {
      const response = await request(app).post("/api/add-user").send({
        pin: "1234",
      })

      expect(response.status).toBe(400)
    })
  })

  describe("POST /api/remove-user", () => {
    beforeEach(async () => {
      await request(app).post("/api/add-user").send({
        name: "John",
        pin: "1234",
      })
    })

    it("should remove a user", async () => {
      const response = await request(app).post("/api/remove-user").send({
        name: "John",
      })

      expect(response.status).toBe(200)
      expect(response.body.success).toBe(true)
    })

    it("should return 404 for non-existent user", async () => {
      const response = await request(app).post("/api/remove-user").send({
        name: "Jane",
      })

      expect(response.status).toBe(404)
    })
  })

  describe("GET /api/list-users", () => {
    it("should list all users", async () => {
      await request(app).post("/api/add-user").send({
        name: "John",
        pin: "1234",
      })

      const response = await request(app).get("/api/list-users")

      expect(response.status).toBe(200)
      expect(response.body.success).toBe(true)
      expect(response.body.data.users).toHaveLength(1)
      expect(response.body.data.users[0].pin).toBe("****")
    })
  })
})
