import { z } from 'zod';

import {
  emailSchema,
  passwordSchema,
  firstNameSchema,
  lastNameSchema,
} from '@/shared/lib/validation';

export const registerFormSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  firstName: firstNameSchema,
  lastName: lastNameSchema,
});
