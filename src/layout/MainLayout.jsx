/* MainLayout — added GSAP route transition (logic preserved) */
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import Typography from "@mui/material/Typography";
import { useDispatch, useSelector } from "react-redux";
import { hideSnackbar } from "../app/slices/commonSlice";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import gsap from "gsap";

import Navbar from "../components/navbar/navbar";
import Header from "../components/header/header";
import Footer from "../components/footer/footer";

const MainLayout = (props) => {
  const { children } = props;
  const { snackbar } = useSelector(({ common }) => common);
  const dispatch = useDispatch();
  const location = useLocation();

  /* Route transition animation */
  useEffect(() => {
    const el = document.getElementById("content-area");
    if (!el) return;

    gsap.fromTo(
      el,
      { opacity: 0, x: 12 },
      { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" },
    );
  }, [location.pathname]);

  return (
    <>
      <div className="layout-root">
        <Navbar {...props} />
        <div className="main-container">
          <Header />
          <main id="content-area" className="main-content">
            {children}
          </main>
          <Footer />
        </div>
      </div>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={snackbar.timeout}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        onClose={() => dispatch(hideSnackbar())}
      >
        <Alert
          onClose={() => dispatch(hideSnackbar())}
          severity={snackbar.type}
        >
          <Typography className="snackbar-text">{snackbar.message}</Typography>
        </Alert>
      </Snackbar>
    </>
  );
};

export default MainLayout;
