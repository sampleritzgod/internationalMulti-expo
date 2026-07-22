import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  company: z.string().max(150).optional().or(z.literal("")),
  email: z.string().email("Please enter a valid email"),
  phone: z
    .string()
    .min(10, "Phone must be at least 10 digits")
    .max(15, "Phone is too long")
    .regex(/^[+\d\s()-]+$/, "Please enter a valid phone number"),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const exhibitorSchema = z.object({
  company: z.string().min(2, "Company name is required").max(150),
  owner: z.string().min(2, "Owner / contact person is required").max(100),
  email: z.string().email("Please enter a valid email"),
  phone: z
    .string()
    .min(10, "Phone must be at least 10 digits")
    .max(15, "Phone is too long")
    .regex(/^[+\d\s()-]+$/, "Please enter a valid phone number"),
  industry: z.string().min(1, "Please select an industry"),
  stallType: z.enum(["standard", "premium", "custom"], {
    error: "Please select a stall type",
  }),
});

export type ExhibitorFormValues = z.infer<typeof exhibitorSchema>;

export const gallerySchema = z.object({
  title: z.string().min(2).max(120),
  url: z.string().url("Please enter a valid image URL"),
  alt: z.string().min(2).max(200),
  order: z.number().int().min(0),
});

export type GalleryFormValues = z.infer<typeof gallerySchema>;

export const faqSchema = z.object({
  question: z.string().min(5).max(300),
  answer: z.string().min(10).max(2000),
  order: z.number().int().min(0),
});

export type FaqFormValues = z.infer<typeof faqSchema>;
