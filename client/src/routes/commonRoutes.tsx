import LoginPage from "../pages/common/Login";


export const commonRoutes = {
  path: "/",
  children: [
    {
      path: "/login",
      element: <LoginPage />
    }
  ],
};
