import { Header, Footer } from "src/widgets/";
import { Outlet } from "react-router-dom";
import { AuthLogin } from "src/features/auth-login";
import PageTransition from "src/shared/ui/page-transition/PageTransition.tsx";

const App = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className={"flex-grow"}>
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <AuthLogin />
      <Footer />
    </div>
  );
};

export default App;
