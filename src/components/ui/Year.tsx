"use client";

import { useEffect, useState } from "react";

// Pages are prerendered, so the build year is the starting value and the browser corrects it.
export default function Year({ initial }: { initial: number }) {
  const [year, setYear] = useState(initial);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}
