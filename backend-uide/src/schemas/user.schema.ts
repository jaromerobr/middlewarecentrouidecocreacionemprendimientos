import { z } from 'zod';

export const createUserSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
    firstName: z.string(),
    lastName: z.string(),
    roleId: z.number().int(),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
