import { lazy, Suspense } from "react";
import DashboardLayoutSkeleton from "../components/shared/Skeleton/DashboardLayoutSkeleton";
import { Navigate } from "react-router";

const AdminLayout = lazy(() => import("../layout/AdminLayout"));
const PrivateRoute = lazy(() => import("./PrivateRoute"));
const Dashboard = lazy(() => import("../pages/admin/Dashboard"));


const MyProfile = lazy(() => import("../pages/admin/Profile/MyProfile"));
const UpdatePassword = lazy(() => import("../pages/admin/Profile/UpdatePassword"));

const AllRole = lazy(() => import("../pages/admin/Role/AllRole"));
const AllUsers = lazy(() => import("../pages/admin/User/AllUsers"));

export const adminRoutes = {
    path: "/admin",
    element: (
        <Suspense fallback={<DashboardLayoutSkeleton />}>
            <PrivateRoute>
                <AdminLayout />
            </PrivateRoute>
        </Suspense>
    ),
    children: [
        {
            index: true,
            element: <Navigate to="/admin/dashboard" replace />
        },
        {
            path: "dashboard",
            element: <Dashboard />
        },

        // profile and role management
        {
            path: "profile/my-profile",
            element: <MyProfile />
        },
        {
            path: "profile/update-password",
            element: <UpdatePassword />
        },
        {
            path: "user-role/role-management",
            element: <AllRole />
        },
        {
            path: "user-role/user-management",
            element: <AllUsers />
        },
    ]
}