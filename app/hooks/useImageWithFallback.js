import { useEffect, useState } from "react";

export function useImageWithFallback(primary, fallback) {
  const [src, setSrc] = useState(primary);

  useEffect(() => {
    setSrc(primary);
    const img = new Image();
    img.onerror = () => setSrc(fallback);
    img.src = primary;
  }, [primary, fallback]);

  return src;
}
