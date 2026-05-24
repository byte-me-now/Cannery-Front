import { Header } from "src/widgets/";
import { Outlet } from "react-router-dom";
import { AuthLogin } from "src/features/auth-login";

const App = () => {
  return (
    <div>
      <Header />
      <main>
        <Outlet />
      </main>
      <AuthLogin />
    </div>
  );
};

export default App;
