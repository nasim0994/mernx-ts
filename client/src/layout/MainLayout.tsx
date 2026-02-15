import { Outlet } from "react-router";

export default function MainLayout() {

  return (
    <>
      <main className="min-h-[90vh] bg-base-100">
        <Outlet />
      </main>
    </>
  );
}
