import { Request, Response, NextFunction } from "express";

export default function verifyWebhook(
  _req: Request,
  _res: Response,
  next: NextFunction
) {
  // Signature verification logic here
  next();
}
