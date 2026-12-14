"use client";

import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { getApiUrl } from "@/lib/config";
import type { Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/context";

// Az e-mail backend (email-backend/templates.js) egyelőre csak magyar és angol sablont ismer:
// a román oldalról küldött üzenetre angol visszaigazolás megy.
const backendLocale = (locale: Locale): "hu" | "en" => (locale === "hu" ? "hu" : "en");

/** Már lefordított, a felhasználónak szánt hibaüzenet; minden más hiba helyett a toastErrDesc jelenik meg. */
class LocalizedError extends Error {}

type ContactFormValues = {
  name: string;
  email: string;
  message: string;
};

export function ContactForm() {
  const { t, locale } = useI18n();

  // Wake the sleeping backend early so the form submit doesn't hit a cold start
  useEffect(() => {
    fetch(getApiUrl("/health")).catch(() => {});
  }, []);

  const contactFormSchema = useMemo(
    () =>
      z.object({
        name: z
          .string()
          .min(2, t("contact.validation.nameMin"))
          .max(50, t("contact.validation.nameMax"))
          .regex(/^[\p{L}\p{M}\s.'-]+$/u, t("contact.validation.namePattern")),
        email: z
          .string()
          .email(t("contact.validation.email"))
          .min(5, t("contact.validation.emailMin"))
          .max(100, t("contact.validation.emailMax")),
        message: z
          .string()
          .min(10, t("contact.validation.messageMin"))
          .max(1000, t("contact.validation.messageMax")),
      }),
    [t],
  );

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  // A felhasználó mindig a saját nyelvén kap hibaüzenetet: a technikai részletek (hálózati hiba,
  // pl. „Failed to fetch”, vagy a backend csak magyar nyelvű hibaszövege) csak a konzolba kerülnek.
  const onSubmit = async (data: ContactFormValues) => {
    try {
      const apiUrl = getApiUrl("/contact");

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...data, locale: backendLocale(locale) }),
      });

      // Check if response is JSON
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        console.error('Non-JSON response:', text);

        // Az errDev csak fejlesztés közben jelenik meg; a prod buildből ez az ág kiesik.
        throw new LocalizedError(
          process.env.NODE_ENV === "development" ? t("contact.errDev") : t("contact.errInvalid"),
        );
      }

      const responseData = await response.json();

      if (!response.ok) {
        console.error('Backend error response:', response.status, responseData);
        throw new LocalizedError(t("contact.toastErrDesc"));
      }

      toast.success(t("contact.toastOk"), {
        description: t("contact.toastOkDesc"),
      });
      form.reset();
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error(t("contact.toastErr"), {
        description: error instanceof LocalizedError ? error.message : t("contact.toastErrDesc"),
      });
    }
  };

  return (
    <div className="animate-fade-in">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-orbitron">
                  {t("contact.name")}
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="text"
                    className="bg-card border-primary/20 focus:border-primary text-foreground"
                    placeholder={t("contact.namePh")}
                    aria-describedby="name-error"
                    aria-invalid={!!form.formState.errors.name}
                  />
                </FormControl>
                <FormMessage id="name-error" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-orbitron">
                  {t("contact.email")}
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="email"
                    className="bg-card border-primary/20 focus:border-primary text-foreground"
                    placeholder={t("contact.emailPh")}
                    aria-describedby="email-error"
                    aria-invalid={!!form.formState.errors.email}
                  />
                </FormControl>
                <FormMessage id="email-error" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-orbitron">
                  {t("contact.message")}
                </FormLabel>
                <FormControl>
                  <Textarea
                    {...field}
                    rows={6}
                    className="bg-card border-primary/20 focus:border-primary text-foreground resize-none"
                    placeholder={t("contact.messagePh")}
                    aria-describedby="message-error"
                    aria-invalid={!!form.formState.errors.message}
                  />
                </FormControl>
                <FormMessage id="message-error" />
              </FormItem>
            )}
          />

          <Button 
            type="submit"
            disabled={form.formState.isSubmitting}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold py-6 text-lg cyber-border animate-pulse-glow disabled:opacity-50 disabled:cursor-not-allowed font-orbitron"
            aria-label={form.formState.isSubmitting ? t("contact.ariaSending") : t("contact.ariaSend")}
          >
            {form.formState.isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                {t("contact.sending")}
              </>
            ) : (
              t("contact.send")
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
}
