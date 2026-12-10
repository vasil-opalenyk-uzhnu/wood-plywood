import { z } from 'zod';

export const emailSchema = z
  .string()
  .trim()
  .min(1, 'emailIsRequired')
  .email('emailIsInvalid')
  .toLowerCase();
