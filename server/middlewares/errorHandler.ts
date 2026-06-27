/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Request, Response, NextFunction } from 'express';

export interface CustomError extends Error {
  statusCode?: number;
}

export const errorHandler = (
  err: CustomError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  console.error(`🚨 [SiriServer Error] ${req.method} ${req.originalUrl} -> ${statusCode}: ${message}`);
  
  res.status(statusCode).json({
    success: false,
    error: err.name || 'ServerError',
    message,
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
};
