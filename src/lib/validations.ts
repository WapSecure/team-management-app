import { z } from 'zod';

export const teamFormSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name too long'),
  description: z.string().min(1, 'Description is required').max(500, 'Description too long'),
  code: z.string().min(1, 'Code is required').max(10, 'Code too long'),
  email: z.string().email('Invalid email address'),
  entity: z.string().min(1, 'Entity is required'),
  manager: z.string().min(1, 'Manager is required'),
  status: z.enum(['Active', 'Inactive']),
});

export type TeamFormValues = z.infer<typeof teamFormSchema>;