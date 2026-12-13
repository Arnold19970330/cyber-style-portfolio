import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ErrorBoundary from "@/components/ErrorBoundary";
import { I18nProvider } from "@/i18n/context";
import Index from "./pages/Index";

// A 404-es oldal ritkán kell, ezért külön csomagban töltődik be.
// A toast értesítéseket (Sonner) csak a kapcsolati űrlap használja, ezért az a Contact komponensben van.
const NotFound = lazy(() => import("./pages/NotFound"));

const App = () => (
  <I18nProvider>
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route
            path="*"
            element={
              <Suspense fallback={null}>
                <NotFound />
              </Suspense>
            }
          />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  </I18nProvider>
);

export default App;
