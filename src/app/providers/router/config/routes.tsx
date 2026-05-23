import type { RouteObject } from "react-router-dom";

import { Home, VacancyDetails } from "src/pages";
import App from "src/app/App";

const routes: RouteObject[] = [
  {
    element: <App />,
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
