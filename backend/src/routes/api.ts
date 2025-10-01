import { Router } from "express"
import { securityApiService } from "../services/securityApi"
import { AppError } from "../middleware/errorHandler"

const router = Router()

router.post("/arm-system", (req, res, next) => {
  try {
    const { mode = "away" } = req.body

    if (mode && !["away", "home", "stay"].includes(mode)) {
      throw new AppError(400, "Invalid mode. Must be 'away', 'home', or 'stay'")
    }

    const result = securityApiService.armSystem(mode)
    res.json(result)
  } catch (error) {
    next(error)
  }
})

router.post("/disarm-system", (req, res, next) => {
  try {
    const result = securityApiService.disarmSystem()
    res.json(result)
  } catch (error) {
    next(error)
  }
})

router.post("/add-user", (req, res, next) => {
  try {
    const result = securityApiService.addUser(req.body)
    res.json(result)
  } catch (error) {
    next(error)
  }
})

router.post("/remove-user", (req, res, next) => {
  try {
    const result = securityApiService.removeUser(req.body)
    res.json(result)
  } catch (error) {
    next(error)
  }
})

router.get("/list-users", (req, res, next) => {
  try {
    const result = securityApiService.listUsers()
    res.json(result)
  } catch (error) {
    next(error)
  }
})

export { router as apiRouter }
