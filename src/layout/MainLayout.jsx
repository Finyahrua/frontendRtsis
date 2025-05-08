import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import Typography from "@mui/material/Typography";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { hideSnackbar } from "../app/slices/commonSlice";
import Navbar from "../components/navbar/navbar";
import Header from "../components/header/header";
import Footer from "../components/footer/footer";

const MainLayout = (props) => {
  const { children } = props;
  const { snackbar } = useSelector(({ common }) => common);
  const dispatch = useDispatch();

  return (
    <>
      <div className="layout-root">
        <Navbar {...props} />
        <div className="main-container">
          <Header />
          <main className="main-content">{children}</main>
          <Footer />
        </div>
      </div>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={snackbar.timeout}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        onClose={() => {
          dispatch(hideSnackbar());
        }}
      >
        <Alert
          onClose={() => {
            dispatch(hideSnackbar());
          }}
          severity={snackbar.type}
        >
          <Typography className="snackbar-text">{snackbar.message}</Typography>
        </Alert>
      </Snackbar>
    </>
  );
};

export default MainLayout;
