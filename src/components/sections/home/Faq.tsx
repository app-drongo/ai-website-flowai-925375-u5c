'use client';

import { HelpCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const DEFAULT_FAQ = {
  badge: 'FAQ',
  title: 'Frequently Asked Questions',
  description:
    "Everything you need to know about FlowAI and our AI-powered workflow automation platform. Can't find the answer you're looking for? Our support team is here to help.",
  faqs: [
    {
      question: "How does FlowAI's no-code setup work?",
      answer:
        "FlowAI's intuitive drag-and-drop interface allows you to build complex workflows without writing a single line of code. Simply select triggers, actions, and conditions from our visual builder. Most marketing teams can create their first automation in under 10 minutes.",
    },
    {
      question: 'What integrations are available with FlowAI?',
      answer:
        'FlowAI connects with 500+ popular marketing tools including HubSpot, Salesforce, Mailchimp, Google Analytics, Slack, Zapier, and more. Our AI automatically suggests the best integrations based on your existing tech stack and workflow goals.',
    },
    {
      question: 'How much time can FlowAI save my marketing team?',
      answer:
        'Our customers typically save 15-20 hours per week on repetitive marketing tasks. FlowAI automates lead scoring, email sequences, social media posting, report generation, and campaign optimization, allowing your team to focus on strategy and creativity.',
    },
    {
      question: "What makes FlowAI's AI suggestions different?",
      answer:
        'Our AI analyzes your marketing data, campaign performance, and industry benchmarks to suggest workflow optimizations, identify bottlenecks, and recommend new automation opportunities. It learns from your preferences and continuously improves suggestions over time.',
    },
    {
      question: 'Is there really a free 14-day trial with full access?',
      answer:
        'Yes! Start your free 14-day trial with complete access to all FlowAI features, including unlimited workflows, all 500+ integrations, and AI-powered suggestions. No credit card required, and you can invite your entire marketing team to collaborate.',
    },
    {
      question: 'How quickly will I see ROI from FlowAI?',
      answer:
        'Most marketing teams see measurable ROI within the first month. Our customers report an average of 300% ROI within 90 days through increased lead conversion rates, reduced manual work, and improved campaign performance. We provide detailed analytics to track your ROI.',
    },
    {
      question: 'What support is available during implementation?',
      answer:
        'Every FlowAI customer gets access to our dedicated success team, comprehensive onboarding program, and extensive knowledge base. Premium plans include priority support, custom workflow consulting, and dedicated account management to ensure your success.',
    },
    {
      question: 'Is FlowAI suitable for mid-size marketing teams?',
      answer:
        'Absolutely! FlowAI is designed specifically for growing marketing teams at mid-size companies. Our platform scales with your needs, supports team collaboration, and provides enterprise-grade security without the complexity of larger solutions.',
    },
  ],
} as const;

type FAQProps = Partial<typeof DEFAULT_FAQ>;

export default function Faq(props: FAQProps) {
  const config = { ...DEFAULT_FAQ, ...props };

  return (
    <section id="faq" className="relative overflow-hidden bg-muted/30 py-20 sm:py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
            <HelpCircle className="size-4" />
            <span data-editable="badge">{config.badge}</span>
          </div>

          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            data-editable="title"
          >
            {config.title}
          </h2>

          <p className="mt-4 text-lg text-muted-foreground" data-editable="description">
            {config.description}
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <Accordion type="single" collapsible defaultValue="item-0" className="space-y-4">
            {config.faqs.map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`item-${idx}`}
                className="rounded-xl border bg-card shadow-sm transition-all hover:shadow-md"
              >
                <AccordionTrigger className="px-6 py-5 text-left text-lg font-semibold hover:no-underline [&[data-state=open]]:border-b">
                  <span data-editable={`faqs[${idx}].question`}>{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6 pt-4">
                  <p
                    className="text-base leading-relaxed text-muted-foreground"
                    data-editable={`faqs[${idx}].answer`}
                  >
                    {faq.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
