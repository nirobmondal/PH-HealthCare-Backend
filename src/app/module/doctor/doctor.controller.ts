import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { doctorService } from "./doctor.service";
import { sendResponse } from "../../shared/sendResponse";
import { StatusCodes } from "http-status-codes";
import { IQueryParams } from "../../interfaces/query.interface";

const getAllDoctors = catchAsync(async (req: Request, res: Response) => {
  const queryParams = req.query;
  const doctors = await doctorService.getAllDoctors(
    queryParams as IQueryParams,
  );

  sendResponse(res, {
    httpStatusCode: StatusCodes.OK,
    success: true,
    message: "Doctors retrieved successfully",
    data: doctors,
  });
});

const getDoctorById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const doctor = await doctorService.getDoctorById(id as string);

  sendResponse(res, {
    httpStatusCode: StatusCodes.OK,
    success: true,
    message: "Doctor retrieved successfully",
    data: doctor,
  });
});

const updateDoctor = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const payload = req.body;
  const doctor = await doctorService.updateDoctor(id as string, payload);

  sendResponse(res, {
    httpStatusCode: StatusCodes.OK,
    success: true,
    message: "Doctor updated successfully",
    data: doctor,
  });
});

const deleteDoctor = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const doctor = await doctorService.deleteDoctor(id as string);

  sendResponse(res, {
    httpStatusCode: StatusCodes.OK,
    success: true,
    message: "Doctor deleted successfully",
    data: doctor,
  });
});

export const doctorController = {
  getAllDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor,
};
