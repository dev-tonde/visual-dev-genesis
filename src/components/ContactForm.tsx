import { motion, type Variants } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { ENQUIRY_TOPICS, getWhatsAppDraftUrl, isWhatsAppNumber } from '@/config/enquiry';
import { PROFILE } from '@/config/profile';

interface ContactFormProps {
  variants: Variants;
}

const ContactForm = ({ variants }: ContactFormProps) => {
  const number = (import.meta.env.VITE_WHATSAPP_NUMBER ?? PROFILE.whatsappNumber).trim();
  const whatsappAvailable = isWhatsAppNumber(number);
  const form = useForm({ defaultValues: { name: '', topic: '' } });

  const onSubmit = ({ name, topic }: { name: string; topic: string }) => {
    const url = getWhatsAppDraftUrl(number, name, topic);
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <motion.div variants={variants}>
      <Card className="glass border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Quick enquiry</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {whatsappAvailable ? (
            <Form {...form}>
              <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <p id="whatsapp-enquiry-help" className="text-sm text-muted-foreground">
                  Both fields are required. You can edit and send the draft in WhatsApp.
                </p>
                <FormField
                  control={form.control}
                  name="name"
                  rules={{ validate: (name) => !!name.trim() || 'Enter your name.' }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your name</FormLabel>
                      <FormControl>
                        <Input autoComplete="given-name" maxLength={100} required {...field} />
                      </FormControl>
                      <FormMessage role="alert" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="topic"
                  rules={{ required: 'Choose what you would like to discuss.' }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>What would you like to discuss?</FormLabel>
                      <FormControl>
                        <select
                          className="flex h-11 w-full rounded-md border border-input bg-background px-3 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background md:text-sm"
                          required
                          {...field}
                        >
                          <option value="" disabled>
                            Choose a topic
                          </option>
                          {ENQUIRY_TOPICS.map(({ value, label }) => (
                            <option key={value} value={value}>
                              {label}
                            </option>
                          ))}
                        </select>
                      </FormControl>
                      <FormMessage role="alert" />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="w-full gradient-primary"
                  size="lg"
                  aria-describedby="whatsapp-enquiry-help"
                >
                  <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                  Continue to WhatsApp
                </Button>
              </form>
            </Form>
          ) : (
            <p className="text-sm text-muted-foreground">
              WhatsApp enquiries are currently unavailable. You can reach me by email.
            </p>
          )}
          <p className="text-sm text-muted-foreground">
            Email me at{' '}
            <a href={PROFILE.emailHref} className="underline hover:text-foreground">
              {PROFILE.email}
            </a>
            .
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ContactForm;
