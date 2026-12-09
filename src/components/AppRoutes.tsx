import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import PageTransition from "./PageTransition";

const Index = lazy(() => import("@/pages/Index"));
const LegalPage = lazy(() => import("@/pages/LegalPage"));
const NotFound = lazy(() => import("@/pages/NotFound"));
const Career = lazy(() => import("@/pages/Career"));
const Articles = lazy(() => import("@/pages/Articles"));
const Article = lazy(() => import("@/pages/Article"));
const Tools = lazy(() => import("@/pages/Tools"));

const transition = (element: React.ReactNode) => (
  <PageTransition>{element}</PageTransition>
);

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={transition(<Index />)} />
    <Route path="/articles" element={transition(<Articles />)} />
    <Route path="/articles/:slug" element={transition(<Article />)} />
    <Route path="/cookie-policy" element={transition(<LegalPage documentKey="cookies" />)} />
    <Route path="/terms" element={transition(<LegalPage documentKey="terms" />)} />
    <Route path="/privacy-policy" element={transition(<LegalPage documentKey="privacy" />)} />
    <Route path="/career" element={transition(<Career />)} />
    <Route path="/tools" element={transition(<Tools />)} />
    <Route path="*" element={transition(<NotFound />)} />
  </Routes>
);

export default AppRoutes;
