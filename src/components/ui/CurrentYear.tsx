'use client';

import React, { useEffect, useState } from 'react';

// Pages are prerendered at build time, so the year is refreshed in the browser.
export default function CurrentYear() {
  const [year, setYear] = useState(() => new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <span suppressHydrationWarning>{year}</span>;
}
