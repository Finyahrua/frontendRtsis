import LockIcon from "@mui/icons-material/Lock";
import PersonIcon from "@mui/icons-material/Person";
import {
  Alert,
  Button,
  CircularProgress,
  Grid,
  InputAdornment,
  TextField,
  Typography,
  Paper,
} from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { doLogin, resetStateAuth } from "../../app/slices/authSlice";
import { validate } from "validate.js";
import gsap from "gsap";
import logoIcon from "../../assets/images/logo.png";
import "./Login.css";

const Login = () => {
  const dispatch = useDispatch();
  const { data, status, error } = useSelector(({ auth }) => auth.login);

  const [errors, setErrors] = useState([]);
  const [formValues, setFormValues] = useState({});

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

  const authSchema = {
    username: {
      presence: { allowEmpty: false },
      numericality: false,
    },
    password: {
      presence: { allowEmpty: false },
    },
  };

  useEffect(() => {
    if (data) window.location.replace(data);
  }, [data]);

  /* GSAP entry animation */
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
    dispatch(resetStateAuth());

    const vErrors = validate(formValues, authSchema);
    if (vErrors) {
      setErrors(vErrors);
      return;
    }

    dispatch(
      doLogin({
        username: formValues?.username?.trim()?.toLowerCase(),
        password: formValues.password,
      }),
    );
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
          {error?.message && (
            <Alert
              severity="error"
              className="loginAlert"
              onClose={() => dispatch(resetStateAuth())}
            >
              <Typography className="snackbar-text">{error.message}</Typography>
            </Alert>
          )}

          <Grid container spacing={2}>
            <Grid item xs={12} ref={addItem} className="brandBlock">
              <div className="brandLogoWrap">
                <img src={logoIcon} alt="logo" className="brandLogo" />
              </div>
              <Typography className="brandTitle">Welcome to RTSIS</Typography>
              <Typography className="brandSubtitle">
                Sign in to your account
              </Typography>
            </Grid>

            <Grid item xs={12} ref={addItem}>
              <TextField
                error={errors["username"] ? true : false}
                helperText={errors["username"] ? errors.username[0] : null}
                type="text"
                variant="outlined"
                label="Username"
                name="username"
                fullWidth
                value={formValues.username || ""}
                onChange={handleChange}
                className="modernField"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon className="fieldIcon" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid item xs={12} ref={addItem}>
              <TextField
                error={errors["password"] ? true : false}
                helperText={errors["password"] ? errors.password[0] : null}
                type="password"
                variant="outlined"
                label="Password"
                name="password"
                fullWidth
                value={formValues.password || ""}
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
                {status === "loading" ? (
                  <CircularProgress size={20} />
                ) : (
                  "Login"
                )}
              </Button>
            </Grid>

            <Grid item xs={12} ref={addItem} className="forgotRow">
              <Typography variant="body1">
                Forgot Password? <a href="/reset-password">Reset here</a>
              </Typography>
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

export default Login;
