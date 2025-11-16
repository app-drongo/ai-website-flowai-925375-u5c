'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Zap, ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PRICING = {
  badge: 'Pricing',
  mainTitle: 'Simple, Transparent',
  mainTitleHighlight: 'Pricing',
  mainDescription:
    'Choose the perfect plan for your workflow automation needs. No hidden fees, no surprises. Start your 14-day free trial today.',
  billingMonthly: 'Monthly',
  billingAnnual: 'Annual',
  billingAnnualBadge: 'Save 20%',

  plans: [
    {
      name: 'Starter',
      description: 'Perfect for small marketing teams getting started with automation',
      price: 'Free',
      period: '',
      badge: null,
      cta: 'Start Free Trial',
      ctaHref: '/signup',
      trial: 'No credit card required',
      popular: false,
      features: [
        'Up to 100 workflow executions/month',
        '5 active workflows',
        '50+ pre-built integrations',
        'Basic AI suggestions',
        'Email support',
        'Standard templates',
      ],
    },
    {
      name: 'Professional',
      description: 'Best for growing marketing teams that need advanced automation',
      price: '$49',
      period: '/month',
      badge: 'Most Popular',
      cta: 'Start Free 14-Day Trial',
      ctaHref: '/signup',
      trial: '14-day free trial • No credit card required',
      popular: true,
      features: [
        'Unlimited workflow executions',
        'Unlimited active workflows',
        '500+ integrations',
        'Advanced AI-powered suggestions',
        'Priority support',
        'Custom templates',
        'Team collaboration',
        'Advanced analytics & ROI tracking',
        'No-code workflow builder',
      ],
    },
    {
      name: 'Enterprise',
      description: 'For large marketing organizations with custom automation needs',
      price: 'Custom',
      period: '',
      badge: 'Contact Sales',
      cta: 'Contact Sales',
      ctaHref: '/contact',
      trial: 'Custom implementation & training included',
      popular: false,
      features: [
        'Everything in Professional',
        'Unlimited team members',
        '24/7 phone support',
        'Custom integrations',
        'Advanced security & compliance',
        'SLA guarantee',
        'Dedicated account manager',
        'Custom training & onboarding',
        'White-label options',
      ],
    },
  ],

  bottomTitle: 'Need a custom solution?',
  bottomDescription:
    "We offer tailored automation solutions for enterprises with specific marketing workflow requirements. Let's discuss how FlowAI can transform your marketing operations.",
  bottomCTA: 'Schedule a Demo',
  bottomCTAHref: '/demo',

  faqTitle: 'Frequently Asked Questions',
  faqDescription: "Everything you need to know about FlowAI's pricing and features.",
  faqs: [
    {
      question: 'How does the 14-day free trial work?',
      answer:
        'Start with full access to Professional features for 14 days. No credit card required. You can cancel anytime or upgrade to continue using FlowAI after your trial ends.',
    },
    {
      question: 'Can I change plans anytime?',
      answer:
        "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any billing adjustments.",
    },
    {
      question: 'What integrations are included?',
      answer:
        'FlowAI includes 500+ integrations with popular marketing tools like HubSpot, Salesforce, Mailchimp, Google Analytics, Facebook Ads, and many more. Custom integrations are available for Enterprise customers.',
    },
    {
      question: 'How does AI-powered automation work?',
      answer:
        "Our AI analyzes your marketing data and suggests optimal workflows, identifies bottlenecks, and recommends improvements to increase ROI. It learns from your team's patterns to provide increasingly personalized suggestions.",
    },
    {
      question: 'Is there a setup fee or long-term contract?',
      answer:
        'No setup fees and no long-term contracts required. You can cancel your subscription at any time. Enterprise customers can choose annual contracts for additional savings.',
    },
    {
      question: 'What kind of support do you provide?',
      answer:
        'Starter plans include email support, Professional plans get priority support with faster response times, and Enterprise customers receive 24/7 phone support plus a dedicated account manager.',
    },
  ],
};

type PricingProps = Partial<typeof DEFAULT_PRICING>;

export default function Pricing(props: PricingProps) {
  const config = { ...DEFAULT_PRICING, ...props };
  const navigate = useSmartNavigation();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Get plan count for responsive grid
  const planCount = config.plans.length;

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-background" data-editable="pricing">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            <span data-editable="badge">{config.badge}</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="mainTitle">{config.mainTitle}</span>
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              <span data-editable="mainTitleHighlight">{config.mainTitleHighlight}</span>
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            <span data-editable="mainDescription">{config.mainDescription}</span>
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center p-1 bg-muted rounded-lg">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-md transition-all',
                billingCycle === 'monthly'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <span data-editable="billingMonthly">{config.billingMonthly}</span>
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2',
                billingCycle === 'annual'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <span data-editable="billingAnnual">{config.billingAnnual}</span>
              <Badge variant="secondary" className="text-xs">
                <span data-editable="billingAnnualBadge">{config.billingAnnualBadge}</span>
              </Badge>
            </button>
          </div>
        </div>

        {/* Pricing Cards - Dynamic grid based on plan count */}
        <div
          className={cn(
            'grid gap-8 max-w-7xl mx-auto mb-24',
            planCount <= 2 && 'grid-cols-1 md:grid-cols-2 max-w-5xl',
            planCount === 3 && 'grid-cols-1 lg:grid-cols-3',
            planCount >= 4 && 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          )}
        >
          {config.plans.map((plan, index) => (
            <Card
              key={index}
              className={cn(
                'relative overflow-hidden transition-all duration-300 hover:shadow-lg',
                plan.popular
                  ? 'border-primary/50 shadow-lg shadow-primary/10 lg:scale-105'
                  : 'border-border/50 hover:border-primary/20'
              )}
            >
              {/* Popular Badge */}
              {plan.popular && plan.badge && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1 shadow-lg">
                    <Star className="size-3 mr-1 fill-current" />
                    <span>{plan.badge}</span>
                  </Badge>
                </div>
              )}

              {/* Background Gradient */}
              {plan.popular && (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
              )}

              <CardHeader className={cn('relative text-center pb-8', plan.popular && 'pt-10')}>
                {plan.badge && !plan.popular && (
                  <Badge variant="outline" className="mb-4 mx-auto w-fit">
                    <span>{plan.badge}</span>
                  </Badge>
                )}

                <CardTitle className="text-2xl mb-2">
                  <span>{plan.name}</span>
                </CardTitle>
                <CardDescription className="text-base mb-6">
                  <span>{plan.description}</span>
                </CardDescription>

                <div className="flex items-end justify-center gap-1">
                  <span className="text-4xl font-bold">
                    <span>{plan.price}</span>
                  </span>
                  {plan.period && (
                    <span className="text-muted-foreground mb-1">
                      <span>{plan.period}</span>
                    </span>
                  )}
                </div>
              </CardHeader>

              <CardContent className="relative space-y-6">
                {/* Features List */}
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <div className="size-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Check className="size-3 text-primary" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  className={cn(
                    'w-full text-base py-6',
                    plan.popular && 'bg-primary hover:bg-primary/90'
                  )}
                  variant={plan.popular ? 'default' : 'outline'}
                  onClick={() => navigate(plan.ctaHref)}
                  data-editable-href={`plan${index + 1}CTAHref`}
                  data-href={plan.ctaHref}
                >
                  {plan.popular && <Zap className="size-4 mr-2" />}
                  <span>{plan.cta}</span>
                </Button>

                {/* Trial text */}
                {plan.trial && (
                  <p className="text-center text-sm text-muted-foreground">
                    <span>{plan.trial}</span>
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              <span data-editable="faqTitle">{config.faqTitle}</span>
            </h3>
            <p className="text-lg text-muted-foreground">
              <span data-editable="faqDescription">{config.faqDescription}</span>
            </p>
          </div>

          <div className="space-y-4">
            {config.faqs.map((faq, index) => (
              <Card key={index} className="border-border/50">
                <CardHeader
                  className="cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => toggleFaq(index)}
                >
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold text-left">
                      <span>{faq.question}</span>
                    </CardTitle>
                    {openFaqIndex === index ? (
                      <ChevronUp className="size-5 text-muted-foreground flex-shrink-0" />
                    ) : (
                      <ChevronDown className="size-5 text-muted-foreground flex-shrink-0" />
                    )}
                  </div>
                </CardHeader>
                {openFaqIndex === index && (
                  <CardContent className="pt-0">
                    <p className="text-muted-foreground leading-relaxed">
                      <span>{faq.answer}</span>
                    </p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="text-center max-w-2xl mx-auto">
          <h3 className="text-xl font-semibold mb-4">
            <span data-editable="bottomTitle">{config.bottomTitle}</span>
          </h3>
          <p className="text-muted-foreground mb-6">
            <span data-editable="bottomDescription">{config.bottomDescription}</span>
          </p>
          <Button
            variant="outline"
            size="lg"
            onClick={() => navigate(config.bottomCTAHref)}
            data-editable-href="bottomCTAHref"
            data-href={config.bottomCTAHref}
          >
            <span data-editable="bottomCTA">{config.bottomCTA}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
