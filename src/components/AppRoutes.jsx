import React from "react";
import Login from "../pages/Login/Login";
import GeneralLayout from "../layout/GeneralLayout";
import Notfound from "./NotFound";
import { Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "../pages/Dashboard/Dashboard";
import MainLayout from "../layout/MainLayout";
import Reports from "../pages/Reports/ReportsList";
import Users from "../pages/Users/UserList";
import Roles from "../pages/Roles/RoleList";
import Permissions from "../pages/Permissions/PermissionList";
import ResetPassword from "../pages/Login/ResetPassword";
import Components from "../pages/Components";
import Forms from "../pages/Forms/Forms";
import Utilities from "../pages/Utilities/Utilities";
/* INJECT ROUTE IMPORTS */

const AppRoutes = () => {
  // const dispatch = useDispatch();
  // const { activeSession } = useSelector(({ auth }) => auth);

  // let location = useLocation();
  // let isUserAuthenticated =
  //   activeSession && activeSession?.hasOwnProperty("TOKEN") ? true : false;

  // const onIdle = () => {
  //   if (activeSession?.hasOwnProperty("TOKEN")) dispatch(logout());
  // };

  // useIdleTimer({
  //   // after 5 minutes of inactivity
  //   timeout: 300000,
  //   onIdle: onIdle,
  //   debounce: 500,
  //   events: ["mousemove", "keydown", "scroll"],
  // });

  // //* builders
  // const publicRoute = ({
  //   component: Component,
  //   path,
  //   layout: Layout,
  //   ...props
  // }) => {
  //   if (isUserAuthenticated === true) {
  //     if (location?.pathname !== "/print") {
  //       return (
  //         <Route
  //           path={path}
  //           element={<Navigate to={"/dashboard"} state={{ from: location }} />}
  //         />
  //       );
  //     }
  //   }
  //   return (
  //     <Route
  //       path={path}
  //       element={
  //         <Layout>
  //           <Component {...props} />
  //         </Layout>
  //       }
  //     />
  //   );
  // };

  // const privateRoute = ({
  //   component: Component,
  //   layout: Layout,
  //   path,
  //   ...props
  // }) => {
  //   if (isUserAuthenticated === false) {
  //     return (
  //       <Route
  //         path={path}
  //         element={<Navigate to={"/login"} state={{ from: location }} />}
  //       />
  //     );
  //   }

  //   if (hasAccess({ type: "path", resource: location.pathname }) === false) {
  //     return (
  //       <Route
  //         path={path}
  //         element={<Navigate to={"/404"} state={{ from: location }} />}
  //       />
  //     );
  //   }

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
      {privateRoute({
        path: "/utilities",
        component: Utilities,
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
        path: "/administration/roles",
        layout: MainLayout,
        component: Roles,
      })}
      {privateRoute({
        path: "/administration/permissions",
        layout: MainLayout,
        component: Permissions,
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
