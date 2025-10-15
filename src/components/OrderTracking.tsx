import { Package, Truck, CheckCircle, Clock, MapPin } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

interface TrackingEvent {
  status: string;
  location: string;
  date: string;
  time: string;
  completed: boolean;
}

interface OrderTrackingProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: string;
}

export function OrderTracking({ isOpen, onClose, orderId }: OrderTrackingProps) {
  // Mock tracking data
  const trackingEvents: TrackingEvent[] = [
    {
      status: 'Order Placed',
      location: 'New York, NY',
      date: '2025-10-14',
      time: '10:30 AM',
      completed: true,
    },
    {
      status: 'Order Confirmed',
      location: 'New York, NY',
      date: '2025-10-14',
      time: '11:00 AM',
      completed: true,
    },
    {
      status: 'Processing',
      location: 'Warehouse - Brooklyn, NY',
      date: '2025-10-14',
      time: '2:15 PM',
      completed: true,
    },
    {
      status: 'Shipped',
      location: 'Brooklyn, NY',
      date: '2025-10-15',
      time: '9:00 AM',
      completed: true,
    },
    {
      status: 'Out for Delivery',
      location: 'Local Facility - Manhattan',
      date: '2025-10-16',
      time: '8:30 AM',
      completed: false,
    },
    {
      status: 'Delivered',
      location: 'Your Address',
      date: 'Est. 2025-10-16',
      time: '6:00 PM',
      completed: false,
    },
  ];

  const currentStep = trackingEvents.findIndex((event) => !event.completed);
  const trackingNumber = `TRK${Math.random().toString(36).substr(2, 12).toUpperCase()}`;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Track Your Order</DialogTitle>
          <DialogDescription>
            Order #{orderId} - Tracking Number: {trackingNumber}
          </DialogDescription>
        </DialogHeader>

        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Estimated Delivery</p>
                <p className="text-xl">October 16, 2025</p>
              </div>
              <Badge className="bg-blue-600">In Transit</Badge>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6">
          <h4 className="mb-6">Tracking History</h4>

          <div className="space-y-4">
            {trackingEvents.map((event, index) => {
              const isCompleted = event.completed;
              const isCurrent = index === currentStep;

              return (
                <div key={index} className="flex gap-4">
                  {/* Timeline */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`rounded-full p-2 ${
                        isCompleted
                          ? 'bg-green-500'
                          : isCurrent
                          ? 'bg-blue-500'
                          : 'bg-gray-300'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="h-5 w-5 text-white" />
                      ) : isCurrent ? (
                        <Truck className="h-5 w-5 text-white" />
                      ) : (
                        <Clock className="h-5 w-5 text-white" />
                      )}
                    </div>
                    {index < trackingEvents.length - 1 && (
                      <div
                        className={`w-0.5 h-16 ${
                          isCompleted ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                      />
                    )}
                  </div>

                  {/* Event Details */}
                  <div className="flex-1 pb-8">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4
                          className={`mb-1 ${
                            isCompleted
                              ? 'text-gray-900'
                              : isCurrent
                              ? 'text-blue-600'
                              : 'text-gray-500'
                          }`}
                        >
                          {event.status}
                        </h4>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <MapPin className="h-4 w-4" />
                          <span>{event.location}</span>
                        </div>
                      </div>
                      <div className="text-right text-sm text-gray-600">
                        <p>{event.date}</p>
                        <p>{event.time}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <Separator className="my-6" />

        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-start gap-3">
            <Package className="h-5 w-5 text-gray-600 mt-1" />
            <div>
              <h4 className="mb-2">Delivery Information</h4>
              <p className="text-sm text-gray-600">
                Your package will be delivered to the address provided during checkout. Make
                sure someone is available to receive the package.
              </p>
              <p className="text-sm text-gray-600 mt-2">
                If you have any questions, contact our support team at support@shophub.com
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
