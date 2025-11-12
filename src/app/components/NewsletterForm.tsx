"use client";

import { useEffect, useRef } from 'react';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { ArrowRight, LoaderCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { SectionHeading } from './SectionHeading';
import { subscribeNewsletter, type FormState } from '@/app/actions';
import { motion } from 'framer-motion';

const initialState: FormState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" className="absolute right-1 top-1/2 -translate-y-1/2 h-[calc(100%-0.5rem)]" disabled={pending} aria-label="Subscribe">
      {pending ? <LoaderCircle className="animate-spin" /> : <ArrowRight />}
    </Button>
  );
}

export function NewsletterForm() {
  const [state, formAction] = useActionState(subscribeNewsletter, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast({
          title: "Success!",
          description: state.message,
        });
        formRef.current?.reset();
      } else {
        toast({
          title: "Error",
          description: state.message,
          variant: "destructive",
        });
        // Shake animation
        if (containerRef.current) {
            containerRef.current.classList.add('animate-shake');
            setTimeout(() => containerRef.current?.classList.remove('animate-shake'), 500);
        }
      }
    }
  }, [state, toast]);

  return (
    <motion.div ref={containerRef} className="flex flex-col items-center gap-8 w-full">
      <SectionHeading
        title="Sign up to our Newsletter"
        subtitle="The Gold District is a dazzling marketplace known for its rich history, vibrant culture, and exceptional craftsmanship."
      />
      <form ref={formRef} action={formAction} className="w-full max-w-md relative">
        <Input
          type="email"
          name="email"
          placeholder="Enter your email address"
          required
          className="h-14 pl-6 pr-20 text-base border-2 border-white/20 focus:border-gold focus:ring-gold bg-transparent"
          aria-label="Email for newsletter"
        />
        <SubmitButton />
      </form>
    </motion.div>
  );
}
