import { HelpCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';

interface FAQSectionProps {
  isOpen: boolean;
  onClose: () => void;
}

const faqs = [
  {
    id: '1',
    question: 'How do I track my order?',
    answer:
      'Once your order is shipped, you will receive a tracking number via email. You can also track your order by logging into your account and visiting the Orders section.',
  },
  {
    id: '2',
    question: 'What is your return policy?',
    answer:
      'We offer a 30-day return policy for most items. Products must be unused and in their original packaging. Simply initiate a return from your account and we\'ll provide a prepaid shipping label.',
  },
  {
    id: '3',
    question: 'How long does shipping take?',
    answer:
      'Standard shipping takes 5-7 business days. Express shipping (2-3 business days) is available for an additional fee. Free shipping is available on orders over $100.',
  },
  {
    id: '4',
    question: 'Do you ship internationally?',
    answer:
      'Yes, we ship to over 100 countries worldwide. International shipping costs and delivery times vary by location. Additional customs fees may apply.',
  },
  {
    id: '5',
    question: 'What payment methods do you accept?',
    answer:
      'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, and Google Pay. All transactions are secured with SSL encryption.',
  },
  {
    id: '6',
    question: 'How do I apply a coupon code?',
    answer:
      'Enter your coupon code at checkout in the "Coupon Code" field and click "Apply". The discount will be reflected in your order total before payment.',
  },
  {
    id: '7',
    question: 'Can I modify or cancel my order?',
    answer:
      'Orders can be modified or cancelled within 1 hour of placement. After that, the order enters processing and cannot be changed. Please contact customer support immediately if you need assistance.',
  },
  {
    id: '8',
    question: 'Are my personal details secure?',
    answer:
      'Yes, we take security seriously. All personal information is encrypted and stored securely. We never share your data with third parties without your consent.',
  },
  {
    id: '9',
    question: 'What if I receive a damaged product?',
    answer:
      'We apologize for any inconvenience. Please contact our customer support within 48 hours of delivery with photos of the damaged item. We\'ll arrange a replacement or full refund immediately.',
  },
  {
    id: '10',
    question: 'Do you offer gift wrapping?',
    answer:
      'Yes, gift wrapping is available for most products for a small additional fee. You can select this option at checkout and add a personalized message.',
  },
];

export function FAQSection({ isOpen, onClose }: FAQSectionProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <HelpCircle className="h-6 w-6" />
            Frequently Asked Questions
          </DialogTitle>
          <DialogDescription>
            Find answers to common questions about shopping, shipping, and returns
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </DialogContent>
    </Dialog>
  );
}
