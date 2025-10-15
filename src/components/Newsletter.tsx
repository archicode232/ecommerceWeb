import { useState } from 'react';
import { Mail, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setIsSubscribed(false);
      }, 3000);
    }
  };

  return (
    <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-0">
      <CardContent className="p-8 md:p-12">
        <div className="max-w-2xl mx-auto text-center text-white">
          {isSubscribed ? (
            <div className="py-4">
              <CheckCircle className="h-16 w-16 mx-auto mb-4" />
              <h3 className="mb-2">Thank You!</h3>
              <p className="text-blue-100">
                You've successfully subscribed to our newsletter.
              </p>
            </div>
          ) : (
            <>
              <Mail className="h-12 w-12 mx-auto mb-4" />
              <h3 className="mb-2">Subscribe to Our Newsletter</h3>
              <p className="text-blue-100 mb-6">
                Get the latest updates on new products, exclusive deals, and special offers
                delivered to your inbox.
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-3 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-white/90"
                />
                <Button type="submit" variant="secondary" className="shrink-0">
                  Subscribe
                </Button>
              </form>
              <p className="text-xs text-blue-100 mt-4">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
