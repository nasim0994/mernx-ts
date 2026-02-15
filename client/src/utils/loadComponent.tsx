
import { Suspense } from "react";
import Spinner from "../components/shared/Spinner";

const Load = (component: React.ReactNode) => {
  return <Suspense fallback={<Spinner />}>{component}</Suspense>;
};

export default Load;
