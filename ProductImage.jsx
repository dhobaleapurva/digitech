import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';

// Falls back to a clearly labelled placeholder; never shows an unrelated picture.
export default function ProductImage({ src, name, className = '' }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  const ok = src && !failed;
  return (
    <div className={`pimg ${className}`}>
      {ok ? <img src={src} alt={name} loading="lazy" onError={() => setFailed(true)} />
        : <div className="pimg-empty" role="img" aria-label={`${name}: photo not yet available`}><ImageOff size={24} /><span>Photo coming soon</span></div>}
      {ok && src.startsWith('/images/parts/') && <em>Illustration</em>}
    </div>
  );
}
