import { lazy, Suspense } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import ScrollToTop from "./ScrollToTop";
import AppRoutes from "./AppRoutes";

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Suspense fallback={<div className="min-h-screen bg-background" aria-label="Loading page" />}>
          <AppRoutes />
        </Suspense>
      </AnimatePresence>
    </>
  );
};

export default AnimatedRoutes;
