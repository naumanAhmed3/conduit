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
      className="shrink-0 text-[11px] font-mono rounded-md ring-1 ring-edge px-2 py-1 text-neutral-400 hover:text-white hover:ring-brand/50 transition"
    >
      {done ? 'copied' : 'copy'}
    </button>
  );
}
