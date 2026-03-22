import { Router } from "express";
import { specialityRoutes } from "../module/speciality/speciality.routes";
import { authRoutes } from "../module/auth/auth.routes";

const router = Router();

router.use("/speciality", specialityRoutes);
router.use("/auth", authRoutes);

export const indexRoutes = router;
