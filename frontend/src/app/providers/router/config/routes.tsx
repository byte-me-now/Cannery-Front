import { lazy, Suspense } from "react";
import type { RouteObject } from "react-router-dom";
import App from "src/app/App";
import PageFallback from "src/shared/ui/page-fallback/PageFallback";

const Home = lazy(() => import("src/pages/home/Home"));
const VacancyDetails = lazy(() => import("src/pages/vacancy-details/VacancyDetails"));

const withSuspense = (element: React.ReactNode) => (
  <Suspense fallback={<PageFallback />}>{element}</Suspense>
);

const routes: RouteObject[] = [
  {
    element: <App />,
    children: [
      { path: "/",            element: withSuspense(<Home />) },
      { path: "/vacancy/:id", element: withSuspense(<VacancyDetails />) },
    ],
  },
];

export default routes;
