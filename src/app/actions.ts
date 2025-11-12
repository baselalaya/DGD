"use server";

import { z } from "zod";

const emailSchema = z.string().email({ message: "Invalid email address." });

export type FormState = {
  message: string;
  success?: boolean;
}

export async function subscribeNewsletter(prevState: FormState, formData: FormData): Promise<FormState> {
  const email = formData.get("email");

  const validatedEmail = emailSchema.safeParse(email);

  if (!validatedEmail.success) {
    return {
      message: validatedEmail.error.errors[0].message,
    };
  }
  
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Simulate a random error
  if (Math.random() > 0.8) {
      return {
          message: "Could not subscribe. Please try again later.",
      }
  }

  return {
    message: "Thank you for subscribing!",
    success: true,
  };
}
