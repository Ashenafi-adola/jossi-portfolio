import { useEffect, useRef } from "react";

export function useReveal(delay = 0) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const show = () => {
      node.style.transitionDelay = `${delay}ms`;
      node.classList.add("is-visible");
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          show();
          observer.unobserve(node);
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 120px 0px" },
    );

    observer.observe(node);

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight + 80 && rect.bottom > -40) {
      show();
    }

    const fallback = window.setTimeout(show, 900 + delay);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [delay]);

  return ref;
}
