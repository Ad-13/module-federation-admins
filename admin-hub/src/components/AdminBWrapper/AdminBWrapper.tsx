import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { mount, unmount } from 'remoteAdminB/AdminBApp';

export default function AdminBWrapper() {
  const elRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    const basePath = location.pathname.replace(/^\/adminB/, '') || '/';
    console.log('[hub] mount remoteAdminB with basePath', basePath);

    mount(el, false, basePath);
    setMounted(true);

    return () => {
      console.log('[hub] unmount remoteAdminB');
      
      unmount();
      if (el) el.innerHTML = '';
    };
  }, []);

  return (
    <div>
      {!mounted && <div>Mounting Admin B...</div>}
      <div className="test" ref={elRef}></div>
    </div>
  );
}
