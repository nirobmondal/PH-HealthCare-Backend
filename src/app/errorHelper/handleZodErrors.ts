import z from "zod";
import { TErrorResponse, TErrorSources } from "../interfaces/error.interface";
import { StatusCodes } from "http-status-codes";

export const handleZodErrors = (err: z.ZodError): TErrorResponse => {
  const statusCode = StatusCodes.BAD_REQUEST;
  const message = "Zod Validation Error";
  const errorSources: TErrorSources[] = [];

  err.issues.forEach((issue) => {
    errorSources.push({
      path: issue.path.join(" => "),
      message: issue.message,
    });
  });
  return {
    statusCode,
    success: false,
    message,
    errorSources,
  };
};
