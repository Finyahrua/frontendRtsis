import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import Typography from "@mui/material/Typography";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { hideSnackbar } from "../app/slices/commonSlice";
import Navbar from "../components/navbar/navbar";
import Header from "../components/header/header";

const MainLayout = (props) => {
  const { children } = props;
  const { snackbar } = useSelector(({ common }) => common);
  const dispatch = useDispatch();

  return (
    <>
      <div>
        <Navbar {...props} />
        <div className="main-container">
          <Header />
          <div
            style={{
              marginTop: "90px",
            }}
          >
            {children}
          </div>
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
