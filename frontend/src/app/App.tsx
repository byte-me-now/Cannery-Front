import { Header, Footer } from "src/widgets/";
import { Outlet } from "react-router-dom";
import { AuthLogin } from "src/features/auth-login";
import PageTransition from "src/shared/ui/page-transition/PageTransition.tsx";
import HeroUI from "src/app/providers/hero-ui/Provider.tsx";
import { useContactsStore } from "src/entities/contacts/model/store.ts";
import { useShallow } from "zustand/react/shallow";
import { useEffect } from "react";

const App = () => {
  const fetchContacts = useContactsStore(
    useShallow((state) => state.fetchContacts),
  );

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <HeroUI>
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
    </HeroUI>
  );
};

export default App;
