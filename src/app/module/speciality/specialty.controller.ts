import { Request, Response } from "express";
import { specialityService } from "./specialty.service";
import { catchAsync } from "../../shared/catchAsync";
import { sendResponse } from "../../shared/sendResponse";
import { StatusCodes } from "http-status-codes";

const createSpeciality = catchAsync(async (req: Request, res: Response) => {
  console.log("File:", req.file);
  console.log("Payload:", req.body);

  const payload = {
    ...req.body,
    icon: req.file?.path,
  };

  const result = await specialityService.createSpeciality(payload);
  sendResponse(res, {
    httpStatusCode: StatusCodes.CREATED,
    success: true,
    message: "Speciality created successfully",
    data: result,
  });
});

const getAllSpecialities = catchAsync(async (req: Request, res: Response) => {
  const result = await specialityService.getAllSpecialities();
  sendResponse(res, {
    httpStatusCode: StatusCodes.OK,
    success: true,
    message: "Specialities retrieved successfully",
    data: result,
  });
});

const deleteSpeciality = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await specialityService.deleteSpeciality(id as string);
  sendResponse(res, {
    httpStatusCode: StatusCodes.OK,
    success: true,
    message: "Speciality deleted successfully",
    data: result,
  });
});

const updateSpeciality = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const payload = req.body;
  const result = await specialityService.updateSpeciality(
    id as string,
    payload,
  );
  sendResponse(res, {
    httpStatusCode: StatusCodes.OK,
    success: true,
    message: "Speciality updated successfully",
    data: result,
  });
});

export const specialityController = {
  createSpeciality,
  getAllSpecialities,
  deleteSpeciality,
  updateSpeciality,
};
