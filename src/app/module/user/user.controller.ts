import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { sendResponse } from "../../shared/sendResponse";
import { userService } from "./user.service";
import { StatusCodes } from "http-status-codes";

const createDoctor = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const payload = req.body;

    const result = await userService.createDoctor(payload);
    sendResponse(res, {
      httpStatusCode: StatusCodes.CREATED,
      success: true,
      message: "Doctor created successfully",
      data: result,
    });
  },
);

const createAdmin = catchAsync(async (req: Request, res: Response) => {
  const payload = req.body;
  const user = req.user;

  const result = await userService.createAdmin(user, payload);

  sendResponse(res, {
    httpStatusCode: StatusCodes.CREATED,
    success: true,
    message: "Admin registered successfully",
    data: result,
  });
});

export const userController = {
  createDoctor,
  createAdmin,
};
