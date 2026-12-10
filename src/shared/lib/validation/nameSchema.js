import { z } from 'zod';

export const firstNameSchema = z
  .string()
  .trim()
  .min(1, 'firstNameRequired')
  .max(50, 'firstNameMax');

export const lastNameSchema = z.string().trim().min(1, 'lastNameRequired').max(50, 'lastNameMax');
