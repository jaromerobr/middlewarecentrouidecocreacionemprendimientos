import { z } from 'zod';

export const createEntrepreneurshipSchema = z.object({
    name: z.string().min(3),
    description: z.string().optional(),
    ownerId: z.number().int(),
    categoryId: z.number().int(),
});

export type CreateEntrepreneurshipInput = z.infer<typeof createEntrepreneurshipSchema>;
