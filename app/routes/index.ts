import { Router } from "express";
import { authRoute } from "../modules/auth/authRoute";
import { userRoute } from "../modules/user/userRoute";
import { roleRoute } from "../modules/role/roleRoute";

const router = Router();

router.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Backend REST API Root!",
    version: "1.0.0",
    status: "Healthy",
  });
});

const moduleRoutes = [
  {
    path: "/auth",
    route: authRoute,
    permissionRoute: false,
  },
  {
    path: "/user",
    route: userRoute,
    permissionRoute: true,
  },
  {
    path: "/role",
    route: roleRoute,
    permissionRoute: true,
  },
];

moduleRoutes.forEach((route) => router.use(route.path, route.route));

router.get("/permission-routes/all", (req, res) => {
  const routes = moduleRoutes
    .filter((route) => route.permissionRoute)
    .map((route) => route.path.replace("/", ""));

  res.json({
    success: true,
    message: "All routes get success",
    data: routes,
  });
});

export default router;
