import type { NextFunction, Request, Response } from "express";
import { logger } from "../logger/logger.js";

type AsyncHandlerType = (
  req: Request,
  res: Response,
  next: NextFunction,
) => Promise<void>;

export const asyncHandler =
  (fn: AsyncHandlerType) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await fn(req, res, next);
    } 
    catch (error) {
      logger.error("something went wrong", error);
    }
  };
