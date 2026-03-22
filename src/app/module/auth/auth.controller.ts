import { NextFunction, Request, Response } from "express";
import { authService } from "./auth.service";
import { catchAsync } from "../../shared/catchAsync";
import { sendResponse } from "../../shared/sendResponse";

const registerPatient = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const payload = req.body;

    await authService.registerPatient(payload);
    sendResponse(res, {
      httpStatusCode: 201,
      success: true,
      message: "Patient registered successfully",
      data: null,
    });
  },
);

const loginPatient = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const payload = req.body;

    const result = await authService.loginPatient(payload);
    sendResponse(res, {
      httpStatusCode: 200,
      success: true,
      message: "Patient logged in successfully",
      data: result,
    });
  },
);

export const authController = {
  registerPatient,
  loginPatient,
};
