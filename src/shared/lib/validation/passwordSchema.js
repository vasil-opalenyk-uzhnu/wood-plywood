import { z } from 'zod';

export const requiredPasswordSchema = z.string().min(1, 'passwordIsRequired');

export const passwordSchema = z
  .string()
  .min(1, 'passwordIsRequired')
  .min(8, 'passwordMin')
  .max(72, 'passwordMax')
  .refine((value) => new TextEncoder().encode(value).length <= 72, 'passwordTooLongInBytes')
  .refine((value) => /[a-z]/.test(value), 'passwordLowercase')
  .refine((value) => /[A-Z]/.test(value), 'passwordUppercase')
  .refine((value) => /\d/.test(value), 'passwordNumber')
  .refine((value) => /[^A-Za-z0-9]/.test(value), 'passwordSpecial');
