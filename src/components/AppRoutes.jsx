import React from "react";
import Login from "../pages/Login/Login";
import GeneralLayout from "../layout/GeneralLayout";
import Notfound from "./NotFound";
import { Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "../pages/Dashboard/Dashboard";
import MainLayout from "../layout/MainLayout";
import Reports from "../pages/Reports/ReportsList";
import Users from "../pages/Users/UserList";
import ResetPassword from "../pages/Login/ResetPassword";
import Components from "../pages/Components";
import Forms from "../pages/Forms/Forms";
/* INJECT ROUTE IMPORTS */

const AppRoutes = () => {
  const publicRoute = ({
    component: Component,
    path,
    layout: Layout,
    ...props
  }) => {
    return (
      <Route
        path={path}
        element={
          <Layout>
            <Component {...props} />
          </Layout>
        }
      />
    );
  };

  const privateRoute = ({
    component: Component,
    layout: Layout,
    path,
    ...props
  }) => {
    return (
      <Route
        path={path}
        element={
          <Layout>
            <Component {...props} />
          </Layout>
        }
      />
    );
  };

  return (
    <Routes>
      {/* public routes */}
      {privateRoute({
        path: "/forms",
        component: Forms,
        layout: MainLayout,
      })}
      {/* INJECT ROUTES */}
      {privateRoute({
        path: "/",
        component: Login,
        layout: GeneralLayout,
      })}

      {publicRoute({
        path: "/login",
        component: Login,
        layout: GeneralLayout,
      })}
      {publicRoute({
        path: "/reset-password",
        component: ResetPassword,
        layout: GeneralLayout,
      })}

      {privateRoute({
        path: "/administration/users",
        layout: MainLayout,
        component: Users,
      })}
      {privateRoute({
        path: "/administration",
        layout: MainLayout,
        component: Users,
      })}
      {privateRoute({
        path: "/dashboard",
        component: Dashboard,
        layout: MainLayout,
      })}
      {privateRoute({
        path: "/reports",
        layout: MainLayout,
        component: Reports,
      })}
      {privateRoute({
        path: "/components",
        layout: MainLayout,
        component: Components,
      })}

      {/* Not Found*/}
      <Route
        path="/404"
        element={
          <GeneralLayout>
            <Notfound />
          </GeneralLayout>
        }
      />

      {/* Catch-all route for undefined paths */}
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
};

export default AppRoutes;
