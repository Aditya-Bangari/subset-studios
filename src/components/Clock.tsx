'use client';

import { useEffect, useState } from 'react';

type Props = { showCity?: boolean; className?: string };

export default function Clock({ showCity = false, className }: Props) {
  const [time, setTime] = useState('—');

  useEffect(() => {
    const tick = () => {
      const t = new Date().toLocaleTimeString('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
      setTime(t);
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={className} style={{ whiteSpace: 'nowrap' }}>
      {time} IST{showCity ? ' · New Delhi' : ''}
    </span>
  );
}
