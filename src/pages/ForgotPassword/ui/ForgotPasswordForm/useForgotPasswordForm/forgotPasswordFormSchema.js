import { z } from 'zod';

import { emailSchema } from '@/shared/lib/validation';

export const forgotPasswordFormSchema = z.object({
  email: emailSchema,
});
