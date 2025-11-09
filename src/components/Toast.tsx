import React, { useEffect, useState } from 'react';
import { useNotification } from '../context/NotificationContext';
import { X, Info, CheckCircle, AlertTriangle } from 'lucide-react';

const Toast: React.FC = () => {
  const { notification, hideNotification } = useNotification();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (notification?.isVisible) {
      setShow(true);
    } else {
      const timer = setTimeout(() => setShow(false), 300); // Wait for fade-out animation
      return () => clearTimeout(timer);
    }
  }, [notification]);

  if (!show) {
    return null;
  }
  
  const { message, type } = notification!;

  const styleConfig = {
    info: {
      bg: 'bg-blue-500',
      icon: <Info className="w-5 h-5" />,
    },
    success: {
      bg: 'bg-green-500',
      icon: <CheckCircle className="w-5 h-5" />,
    },
    error: {
      bg: 'bg-red-500',
      icon: <AlertTriangle className="w-5 h-5" />,
    },
  };

  const { bg, icon } = styleConfig[type];

  return (
    <div
      className={`fixed bottom-5 right-5 w-auto max-w-sm p-4 rounded-lg shadow-lg text-white flex items-center gap-4 z-[100] transition-all duration-300 ${
        notification?.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      } ${bg}`}
    >
      {icon}
      <span className="flex-1 text-sm font-medium">{message}</span>
      <button onClick={hideNotification} className="p-1 rounded-full hover:bg-white/20">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Toast;
