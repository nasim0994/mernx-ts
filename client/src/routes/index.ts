import { createBrowserRouter } from "react-router";
import { mainRoutes } from "./mainRoutes";
import { commonRoutes } from "./commonRoutes";
import { adminRoutes } from "./adminRoutes";

export const router = createBrowserRouter([
  mainRoutes,
  commonRoutes,
  adminRoutes,
]);
