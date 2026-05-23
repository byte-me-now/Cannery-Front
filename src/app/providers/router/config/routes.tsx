import type { RouteObject } from "react-router-dom";

import { Home, VacancyDetails } from "src/pages";
import Layout from "src/shared/ui/layout/Layout.tsx";

const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/vacancy/:id",
        element: <VacancyDetails />,
      },
    ],
  },
];

export default routes;
