import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";

const BackLink = () => (
  <Link
    to={"/"}
    className={
      "text-accent flex gap-3 items-center h-20 w-max transition-all duration-200 hover:text-primary"
    }
  >
    <ArrowLeft strokeWidth={1} />
    Back to all vacancies
  </Link>
);

export default BackLink;
