import { Router } from "express";
import * as registerationService from "./service/registeration.service.js"

const router = Router()


router.get("/signup" ,registerationService.signup )

export default router;