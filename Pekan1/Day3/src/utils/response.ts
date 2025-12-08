import { Response } from "express";

interface ApiError {
  field: string;
  message: string;
}

export const successResponse = (
  res: Response,
  message: string,
  data: unknown = null,
  extra: Record<string, unknown> = {}
) => {
  return res.status(200).json({
    success: true,
    message,
    data,
    ...extra,
  });
};

export const errorResponse = (
  res: Response,
  message: string,
  errors: ApiError[] = [],
  status: number = 400
) => {
  return res.status(status).json({
    success: false,
    message,
    errors,
  });
};
