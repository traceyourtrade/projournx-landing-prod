import * as yup from "yup"

export const contactFormSchema = yup.object({
  firstName: yup.string().min(2).max(100).required(),
  lastName: yup.string().min(2).max(100).required(),
  email: yup.string().email().required(),
  phoneNumber: yup.string().min(10).max(15).optional(),
  subject: yup.string().oneOf([
    "feature-request",
    "platform-improvements",
    "broker-integrations",
    "general-inquiry",
  ]),
  title: yup.string().min(5).max(100).required(),
  message: yup.string().min(10).max(1000).required(),
});

export type ContactFormType = yup.InferType<typeof contactFormSchema>;
