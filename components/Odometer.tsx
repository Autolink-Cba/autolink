"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Renders a number as a strip of digits that roll like a car odometer
 * whenever the value changes. This is AutoLink's signature motif — used for
 * vehicle prices, quote results, and installment amounts.
 */
export default function Odometer({
  value,
  prefix = "",
  className = "",
}: {
  value: number;
  prefix?: string;
  className?: string;
}) {
  const digits = Math.round(value).toString().split("");
  const prevDigits = useRef<string[]>(digits);
  const [, force] = useState(0);

  useEffect(() => {
    prevDigits.current = digits;
    force((n) => n + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span className={`inline-flex items-baseline font-mono tabular-nums ${className}`}>
      {prefix && <span className="mr-1">{prefix}</span>}
      {digits.map((d, i) => {
        const isDigit = /\d/.test(d);
        if (!isDigit) {
          return (
            <span key={`${i}-${d}`} className="opacity-70">
              {d}
            </span>
          );
        }
        const num = parseInt(d, 10);
        return (
          <span key={i} className="odometer-digit">
            <span
              className="odometer-track"
              style={{ transform: `translateY(-${num}em)` }}
            >
              {Array.from({ length: 10 }).map((_, n) => (
                <span key={n}>{n}</span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
