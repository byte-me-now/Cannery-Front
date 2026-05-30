import { HeroUIProvider } from "@heroui/react";
import { useHref, useNavigate } from "react-router-dom";

// heroui provider 2.8.10
function HeroUI({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  return (
    <HeroUIProvider navigate={navigate} useHref={useHref}>
      {children}
    </HeroUIProvider>
  );
}

export default HeroUI;
