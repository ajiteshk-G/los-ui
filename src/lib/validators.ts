import { z } from 'zod';

export const loanApplicationSchema = z.object({
  firstName: z.string().min(1, { message: "First name is required." }),
  lastName: z.string().min(1, { message: "Last name is required." }),
  aadhar: z.string().regex(/^\d{12}$/, { message: "Must be a valid 12-digit Aadhar number." }),
  pan: z.string().regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, { message: "Must be a valid PAN number." }).toUpperCase(),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().regex(/^\+?[1-9]\d{9,14}$/, { message: "Please enter a valid phone number." }),
  loanAmount: z.coerce.number().min(1000, { message: "Loan amount must be at least 1,000." }).max(10000000, { message: "Loan amount cannot exceed 10,000,000." }),
  loanType: z.enum(['personal', 'home', 'car'], {
    required_error: "You need to select a loan type.",
  }),
});
