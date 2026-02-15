import MainLayout from "@/layout/MainLayout";
import Home from "@/pages/main/Home";
import Load from "@/utils/loadComponent";


export const mainRoutes = {
  path: "/",
  element: <MainLayout />,
  children: [
    {
      path: "/",
      element: Load(<Home />),
    },

  ],
};
