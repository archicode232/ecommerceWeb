import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Verified Buyer',
    rating: 5,
    comment:
      'Amazing shopping experience! Fast delivery and excellent customer service. The products exceeded my expectations.',
    date: '2 weeks ago',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Verified Buyer',
    rating: 5,
    comment:
      'Best online store I\'ve used. Great prices, quality products, and the checkout process is super smooth.',
    date: '1 month ago',
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Verified Buyer',
    rating: 5,
    comment:
      'I love shopping here! The product descriptions are accurate, and returns are hassle-free. Highly recommend!',
    date: '3 weeks ago',
  },
];

export function Testimonials() {
  return (
    <div className="py-12">
      <div className="text-center mb-8">
        <h2 className="mb-2">What Our Customers Say</h2>
        <p className="text-gray-600">Don't just take our word for it</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.id} className="relative">
            <CardContent className="pt-6">
              <Quote className="h-8 w-8 text-blue-600 opacity-20 mb-4" />
              
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-gray-700 mb-6">{testimonial.comment}</p>

              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm">{testimonial.name}</p>
                  <p className="text-xs text-gray-500">{testimonial.role}</p>
                </div>
              </div>

              <p className="text-xs text-gray-400 mt-4">{testimonial.date}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
