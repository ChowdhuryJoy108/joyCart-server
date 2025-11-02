import express from "express"
import { createStore } from "../controllers/stores.controllers.js"
import upload from "../middlewares/multerMiddlewares.js"
import { verifySeller, verifyToken } from "../middlewares/authMiddlewares.js"

const router =  express.Router()

router.post('/', verifyToken, verifySeller, upload.fields([{name:"logo"}, {name:"coverImg"}]), createStore);

router.get('/seller/:email/has-store', verifyToken,  )

export default router