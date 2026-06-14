"use server";

import { prisma } from "@/lib/prisma";
import { z } from "zod";

const InquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  phone: z.string().min(9, "Phone number must be at least 9 digits."),
  serviceNeeded: z.string().optional().nullable(),
  message: z.string().min(5, "Message must be at least 5 characters."),
});

export type InquiryState = {
  success: boolean;
  message: string;
  errors?: {
    name?: string[];
    phone?: string[];
    serviceNeeded?: string[];
    message?: string[];
  };
};

export async function createInquiry(
  prevState: any,
  formData: FormData
): Promise<InquiryState> {
  const rawFields = {
    name: formData.get("name") as string,
    phone: formData.get("phone") as string,
    serviceNeeded: formData.get("serviceNeeded") as string,
    message: formData.get("message") as string,
  };

  // 1. Validate fields with Zod
  const validatedFields = InquirySchema.safeParse(rawFields);

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Form validation failed. Please check your inputs.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const data = validatedFields.data;

  try {
    // 2. Write to database
    await prisma.inquiry.create({
      data: {
        name: data.name,
        phone: data.phone,
        serviceNeeded: data.serviceNeeded || "General CCTV Inquiry",
        message: data.message,
        status: "PENDING",
      },
    });

    return {
      success: true,
      message: "Your inquiry has been successfully sent! We will contact you shortly.",
    };
  } catch (error) {
    console.error("Database error saving inquiry:", error);
    
    // Fail gracefully in case DB is offline/unreachable
    return {
      success: false,
      message: "Your submission was validated, but database saving failed. Please call or WhatsApp us directly.",
    };
  }
}
