import z from "zod";

export const validateRequest = (zodSchema: z.ZodObject) => {
  return (req: any, res: any, next: any) => {
    if (req.body.data) {
      req.body = JSON.parse(req.body.data);
    }

    const parsedResult = zodSchema.safeParse(req.body);

    if (!parsedResult.success) {
      next(parsedResult.error);
    }
    // sanitized data
    req.body = parsedResult.data;
    next();
  };
};
