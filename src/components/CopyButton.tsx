import React, { useEffect, useRef, useState } from 'react';
import { CopyIcon } from './Icons';

export function copyToClipboard(text: string): Promise<void> {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  }
  return fallbackCopy(text);
}

function fallbackCopy(text: string): Promise<void> {
  return new Promise((resolve) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.className = 'fixed opacity-0 pointer-events-none';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch {
      // ignore fallback errors
    }
    document.body.removeChild(ta);
    resolve();
  });
}

interface CopyButtonProps {
  text: string;
  label?: string;
}

export const CopyButton: React.FC<CopyButtonProps> = ({ text, label = 'Copy number' }) => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleClick = () => {
    void copyToClipboard(text).then(() => {
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      type="button"
      className={`copybtn${copied ? ' done' : ''}`}
      onClick={handleClick}
    >
      <CopyIcon />
      <span>{copied ? 'Copied' : label}</span>
    </button>
  );
};
