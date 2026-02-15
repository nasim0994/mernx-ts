import { NextFunction, Request, Response } from 'express';
import { ZodObject } from 'zod';

const verifyValidate = (schema: ZodObject<any>) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        ...req.body,
      });

      next();
    } catch (err) {
      next(err);
    }
  };
};

export default verifyValidate;
