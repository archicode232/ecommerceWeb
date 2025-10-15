import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

interface CountdownTimerProps {
  endDate: Date;
  onExpire?: () => void;
}

export function CountdownTimer({ endDate, onExpire }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const difference = endDate.getTime() - new Date().getTime();
    
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      expired: false,
    };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft();
      setTimeLeft(newTimeLeft);

      if (newTimeLeft.expired && onExpire) {
        onExpire();
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [endDate, onExpire]);

  if (timeLeft.expired) {
    return (
      <div className="flex items-center gap-2 text-red-600">
        <Clock className="h-4 w-4" />
        <span>Sale Ended</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2">
        <Clock className="h-4 w-4" />
        <span className="text-sm">Ends in:</span>
      </div>
      
      <div className="flex gap-2">
        {timeLeft.days > 0 && (
          <div className="flex flex-col items-center bg-gray-100 px-3 py-1 rounded">
            <span className="text-lg">{timeLeft.days}</span>
            <span className="text-xs text-gray-600">Days</span>
          </div>
        )}
        <div className="flex flex-col items-center bg-gray-100 px-3 py-1 rounded">
          <span className="text-lg">{String(timeLeft.hours).padStart(2, '0')}</span>
          <span className="text-xs text-gray-600">Hours</span>
        </div>
        <div className="flex flex-col items-center bg-gray-100 px-3 py-1 rounded">
          <span className="text-lg">{String(timeLeft.minutes).padStart(2, '0')}</span>
          <span className="text-xs text-gray-600">Mins</span>
        </div>
        <div className="flex flex-col items-center bg-gray-100 px-3 py-1 rounded">
          <span className="text-lg">{String(timeLeft.seconds).padStart(2, '0')}</span>
          <span className="text-xs text-gray-600">Secs</span>
        </div>
      </div>
    </div>
  );
}
