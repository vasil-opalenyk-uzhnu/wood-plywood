import { z } from 'zod';

import { emailSchema, requiredPasswordSchema } from '@/shared/lib/validation';

export const loginFormSchema = z.object({
  email: emailSchema,
  password: requiredPasswordSchema,
});
