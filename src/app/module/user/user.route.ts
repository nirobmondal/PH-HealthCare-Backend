import { Router } from "express";
import { userController } from "./user.controller";
import { validateRequest } from "../../middleware/validateRequest";
import { userSchema } from "better-auth";
import { Role } from "../../../generated/prisma/enums";
import { checkAuth } from "../../middleware/checkAuth";

const router = Router();

router.post(
  "/create-doctor",
  validateRequest(userSchema),
  checkAuth(Role.SUPER_ADMIN, Role.ADMIN),
  userController.createDoctor,
);

router.post(
  "/create-admin",
  checkAuth(Role.SUPER_ADMIN, Role.ADMIN),
  userController.createAdmin,
);

export const userRoutes = router;
