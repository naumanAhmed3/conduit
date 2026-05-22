'use client';

import { useState } from 'react';

export function Copy({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(text).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1400);
        });
      }}
      className="shrink-0 text-[11px] font-mono uppercase tracking-[0.1em] px-2.5 py-1 rounded text-muted hover:text-accent transition"
    >
      {done ? 'copied' : 'copy'}
    </button>
  );
}
