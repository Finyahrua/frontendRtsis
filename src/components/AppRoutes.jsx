/* eslint-disable no-unused-vars */
import React from "react";
import Login from "../pages/Login/Login";
import GeneralLayout from "../layout/GeneralLayout";
import Notfound from "./NotFound";
import { Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "../pages/Dashboard/Dashboard";
import MainLayout from "../layout/MainLayout";
import Reports from "../pages/Reports/ReportsList";
import Users from "../pages/Users/UserList";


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
        path: "/",
        component: Login,
        layout: GeneralLayout,
      })}

      {publicRoute({
        path: "/login",
        component: Login,
        layout: GeneralLayout,
      })}

      {privateRoute({
        path: "/users",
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

      {/* Not Found*/}
      <Route
        element={
          <GeneralLayout>
            <Notfound />
          </GeneralLayout>
        }
        path="/404"
      />
      <Route path="*" element={<Navigate to="404" />} />
    </Routes>
  );
};

export default AppRoutes;
