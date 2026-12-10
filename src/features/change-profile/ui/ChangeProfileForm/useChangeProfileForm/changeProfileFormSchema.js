import { z } from 'zod';

import { firstNameSchema, lastNameSchema } from '@/shared/lib/validation';

export const changeProfileFormSchema = z.object({
  firstName: firstNameSchema,
  lastName: lastNameSchema,
});
