import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { mount, unmount } from 'remoteAdminA/AdminAApp';

export default function AdminAWrapper() {
  const elRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    const basePath = location.pathname.replace(/^\/adminA/, '') || '/';
    console.log('[hub] mount remoteAdminA with basePath', basePath);

    mount(el, false, basePath);
    setMounted(true);

    return () => {
      console.log('[hub] unmount remoteAdminA');
      unmount();
      if (el) el.innerHTML = '';
    };
  }, []);

  return (
    <div>
      {!mounted && <div>Mounting Admin A...</div>}
      <div className="test" ref={elRef}></div>
    </div>
  );
}
