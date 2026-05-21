import { Routes, Route } from "react-router-dom";
import Layout from "src/shared/ui/layout/Layout.tsx";
import HomePage from "src/pages/home-page/ui/HomePage.tsx";

const App = () => {
  return (
    <Routes>
      <Route path={"/"} element={<Layout />}>
        <Route index element={<HomePage />} />
      </Route>
    </Routes>
  );
};

export default App;
