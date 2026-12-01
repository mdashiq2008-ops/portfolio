import { useEffect, useState } from 'react';

/** Live clock using the visitor's own browser time zone. */
export default function Clock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const time = now.toLocaleTimeString([], { hour12: false });
  const zone = new Intl.DateTimeFormat([], { timeZoneName: 'short' })
    .formatToParts(now)
    .find((p) => p.type === 'timeZoneName')?.value;

  return (
    <span className="clock" aria-hidden="true">
      {time} {zone}
    </span>
  );
}
