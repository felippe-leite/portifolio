import { useEffect, useRef, useState, type ReactNode } from "react";

// Mostra o conteúdo com um fade ao entrar na tela, uma vez só
function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal empty:hidden ${visible ? "is-visible" : ""}`}>
      {children}
    </div>
  );
}

export default Reveal;
