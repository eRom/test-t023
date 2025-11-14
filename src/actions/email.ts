"use server";

import { Resend } from "resend";

import { EmailTemplate } from "@/components/mails/EmailTemplate";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendEmail = async (to: string, name: string) => {
  try {
    const { data, error } = await resend.emails.send({
      from: "Neo Project <onboarding@resend.dev>", // Remplacez par votre domaine
      to: [to],
      subject: "Bienvenue !",
      react: await EmailTemplate({ name }),
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (error) {
    return { success: false, error: "Une erreur est survenue." };
  }
};
