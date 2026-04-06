"use client";

import { useEffect, useState } from "react";

import { getCountdown } from "@/lib/format";

export function PromoTimer({ expiresAt }: { expiresAt: string }) {
  const [time, setTime] = useState(() => getCountdown(expiresAt));

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(getCountdown(expiresAt));
    }, 60000);

    return () => clearInterval(timer);
  }, [expiresAt]);

  return (
    <span>
      До конца акции: {time.days}д {time.hours}ч {time.minutes}м
    </span>
  );
}
