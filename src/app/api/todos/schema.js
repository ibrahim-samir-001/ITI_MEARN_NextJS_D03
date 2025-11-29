import z from "zod";

export const validationSchema = z.object({
  title: z.string().min(3).max(20),
  description: z.string().max(500).optional(),
  status: z.enum(["todo", "in progress", "completed"]).optional(),
});
