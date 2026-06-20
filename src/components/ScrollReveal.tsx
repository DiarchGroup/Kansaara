'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    // Setup observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px', // Trigger slightly before coming in full view
      }
    );

    // Get elements
    const elements = document.querySelectorAll('.reveal, .reveal-stagger, .hero-title');
    elements.forEach((el) => observer.observe(el));

    // Stagger containers logic
    const staggerContainers = document.querySelectorAll('.reveal-stagger');
    staggerContainers.forEach((container) => {
      // Find all immediate children and ensure they get reveal transitions
      Array.from(container.children).forEach((child, index) => {
        const htmlChild = child as HTMLElement;
        if (!htmlChild.style.transitionDelay) {
          htmlChild.style.setProperty('--d', `${index * 100}ms`);
        }
      });
    });

    return () => {
      observer.disconnect();
    };
  }, [pathname]); // Re-run when page changes

  return null;
}
