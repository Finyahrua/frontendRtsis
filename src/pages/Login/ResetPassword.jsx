/* Reset Password — modernized UI only, logic unchanged */
import LockIcon from "@mui/icons-material/Lock";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import {
  Button,
  CircularProgress,
  Grid,
  InputAdornment,
  TextField,
  Typography,
  Paper,
} from "@mui/material";
import { useEffect, useRef, useState } from "react";
import logoIcon from "../../assets/images/logo.png";
import gsap from "gsap";
import "./Login.css";

const ResetPassword = () => {
  const [errors, setErrors] = useState([]);
  const [formValues, setFormValues] = useState({});

  /* GSAP refs */
  const panelRef = useRef(null);
  const itemsRef = useRef([]);
  itemsRef.current = [];
  const addItem = (el) =>
    el && !itemsRef.current.includes(el) && itemsRef.current.push(el);

  const handleChange = (event) => {
    event.persist();
    const inputName = event.target.name;
    const inputValue = event.target.value;

    setFormValues({
      ...formValues,
      [inputName]: inputValue,
    });
  };

  useEffect(() => {
    // redirection logic to login after password reset
  }, []);

  /* GSAP entry */
  useEffect(() => {
    gsap.fromTo(
      panelRef.current,
      { opacity: 0, y: 30, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "power3.out" },
    );

    gsap.fromTo(
      itemsRef.current,
      { opacity: 0, y: 15 },
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.08,
        ease: "power2.out",
        delay: 0.2,
      },
    );
  }, []);

  const handleSubmit = () => {
    window.location.replace("/login");
  };

  return (
    <div className="loginRoot">
      <Paper ref={panelRef} className="loginPanel" elevation={0}>
        <form
          autoComplete="off"
          className="loginFormModern"
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit(formValues);
          }}
        >
          <Grid container spacing={2}>
            <Grid item xs={12} ref={addItem} className="brandBlock">
              <div className="brandLogoWrap">
                <img src={logoIcon} alt="logo" className="brandLogo" />
              </div>
              <Typography className="brandTitle">Reset Password</Typography>
              <Typography className="brandSubtitle">
                Enter and confirm your new secure password
              </Typography>
            </Grid>

            <Grid item xs={12} ref={addItem}>
              <TextField
                error={errors["newPassword"] ? true : false}
                helperText={
                  errors["newPassword"] ? errors.newPassword[0] : null
                }
                type="password"
                variant="outlined"
                label="New Password"
                name="newPassword"
                fullWidth
                value={formValues.newPassword || ""}
                onChange={handleChange}
                className="modernField"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon className="fieldIcon" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid item xs={12} ref={addItem}>
              <TextField
                error={errors["confirmPassword"] ? true : false}
                helperText={
                  errors["confirmPassword"] ? errors.confirmPassword[0] : null
                }
                type="password"
                variant="outlined"
                label="Confirm Password"
                name="confirmPassword"
                fullWidth
                value={formValues.confirmPassword || ""}
                onChange={handleChange}
                className="modernField"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon className="fieldIcon" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid item xs={12} ref={addItem}>
              <Button
                type="submit"
                variant="contained"
                fullWidth
                className="loginButton"
              >
                Reset password
              </Button>
            </Grid>

            <Grid item xs={12} ref={addItem} className="forgotRow">
              <a href="/login" className="backLink">
                <ArrowBackIosNewIcon className="backIcon" />
                Back to Login
              </a>
            </Grid>
          </Grid>
        </form>
      </Paper>

      <Typography className="loginFooter">
        © {new Date().getFullYear()} Bank of Tanzania
      </Typography>
    </div>
  );
};

export default ResetPassword;
