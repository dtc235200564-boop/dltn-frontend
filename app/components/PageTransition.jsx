"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function PageTransition({ children }) {
  const router = useRouter();
  const [phase, setPhase] = useState("idle");
  const timeoutRef = useRef(null);
  const navigationLockRef = useRef(false);

  const navigate = useCallback((href) => {
    if (navigationLockRef.current) return;
    navigationLockRef.current = true;
    clearTimeout(timeoutRef.current);
    setPhase("leaving");
    timeoutRef.current = setTimeout(() => {
      router.push(href);
      setPhase("entering");
      timeoutRef.current = setTimeout(() => setPhase("idle"), 750);
    }, 320);
    timeoutRef.current = setTimeout(() => {
      navigationLockRef.current = false;
    }, 1100);
  }, [router]);

  useEffect(() => {
    const handleClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) return;

      const anchor = event.target.closest("a");
      if (!anchor || anchor.target === "_blank") return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) return;

      event.preventDefault();
      if (navigationLockRef.current) return;
      if (
        (url.pathname === "/vi" || url.pathname === "/lo") &&
        url.hash === "#destinations"
      ) {
        navigationLockRef.current = true;
        navigationLockRef.current = true;
        const page = document.querySelector(".travel-page-enter");
        if (page) page.classList.add("page-leave");
        setTimeout(() => {
          router.push(url.pathname);
          const scrollWhenReady = () => {
            const target = document.getElementById("destinations");
            if (target) {
              window.history.replaceState(null, "", `${url.pathname}${url.hash}`);
              target.scrollIntoView({ behavior: "smooth" });
            } else {
              setTimeout(scrollWhenReady, 50);
            }
          };
          setTimeout(scrollWhenReady, 100);
          setTimeout(() => {
            navigationLockRef.current = false;
          }, 900);
        }, 120);
        return;
      }
      if (url.pathname === "/vi" || url.pathname === "/lo") {
        navigationLockRef.current = true;
        const page = document.querySelector(".travel-page-enter");
        if (page) {
          page.classList.add("page-leave");
          setTimeout(() => router.push(url.pathname), 120);
        } else {
          router.push(url.pathname);
        }
        setTimeout(() => {
          navigationLockRef.current = false;
        }, 900);
        return;
      }
      if (["/trips", "/services", "/about"].includes(url.pathname)) {
        navigationLockRef.current = true;
        const page = document.querySelector(".travel-page-enter");
        if (page) {
          page.classList.add("page-leave");
          setTimeout(() => router.push(url.pathname), 120);
        } else {
          router.push(url.pathname);
        }
        setTimeout(() => {
          navigationLockRef.current = false;
        }, 900);
        return;
      }
      navigate(`${url.pathname}${url.search}${url.hash}`);
    };

    const handleNavigateEvent = (event) => navigate(event.detail.href);
    document.addEventListener("click", handleClick);
    window.addEventListener("page-transition:navigate", handleNavigateEvent);
    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("page-transition:navigate", handleNavigateEvent);
      clearTimeout(timeoutRef.current);
    };
  }, [navigate]);

  return (
    <>
      {children}
      <div className={`page-transition page-transition--${phase}`} aria-hidden="true" />
    </>
  );
}
