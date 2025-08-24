import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string(),
  confirmPassword: z.string(),
});


export type LoginCredentials = z.infer<typeof loginSchema>;
export type SignUpCredentials = z.infer<typeof signUpSchema>;
