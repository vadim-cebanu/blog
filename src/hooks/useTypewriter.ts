import { useEffect, useState } from 'react';

export function useTypewriter(text: string, speed = 65) {
  const [length, setLength] = useState(0);

  useEffect(() => {
    if (length >= text.length) return;
    const id = setTimeout(() => setLength(length + 1), speed);
    return () => clearTimeout(id);
  }, [length, text, speed]);

  return text.slice(0, length);
}
