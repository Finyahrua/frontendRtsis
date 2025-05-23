/* eslint-disable no-unused-vars */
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
} from "@mui/material";
import Paper from "@mui/material/Paper";
import { useEffect, useState } from "react";
import logoIcon from "../../assets/images/logo.png";
import "./Login.css";
import { useDispatch, useSelector } from "react-redux";
import { doLogin, resetStateAuth } from "../../app/slices/authSlice";
import { validate } from "validate.js";

const Login = () => {
  const dispatch = useDispatch();

  const { data, status, error } = useSelector(({ auth }) => auth.login);
  const [errors, setErrors] = useState([]);
  const [formValues, setFormValues] = useState({});

  const handleChange = (event) => {
    event.persist();
    let inputName = event.target.name;
    let inputValue = event.target.value;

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
    if (data) {
      window.location.replace(data);
    }
  }, [data]);

  const handleSubmit = () => {
    //clear errors
    dispatch(resetStateAuth());
    //Validate the whole form onSubmit
    let errors = validate(formValues, authSchema);
    if (errors) {
      setErrors(errors);
      return;
    }
    //dispatch action
    dispatch(
      doLogin({
        username: formValues?.username?.trim()?.toLowerCase(),
        password: formValues.password,
      })
    );
  };
  return (
    <div className={"root"}>
      <Paper className={"wrapper"}>
        <form
          autocomplete="off"
          id="user-login-form"
          className={"loginForm"}
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit(formValues);
          }}
        >
          {error?.message && (
            <Alert
              severity="error"
              style={{ marginBottom: "1rem" }}
              onClose={() => dispatch(resetStateAuth())}
            >
              <Typography className="snackbar-text">{error.message}</Typography>
            </Alert>
          )}

          <Grid container spacing={1}>
            <Grid item md={6}>
              <p style={{ fontSize: "1.5em" }}> Login Form </p>

              <TextField
                error={errors["username"] ? true : false}
                helperText={errors["username"] ? errors.username[0] : null}
                type="text"
                variant="outlined"
                margin="dense"
                label="Username"
                name="username"
                id="signin-username"
                classes={{ root: "adornedStart" }}
                fullWidth
                value={formValues.username || ""}
                onChange={handleChange}
                style={{
                  width: "90%",
                  marginTop: "2rem",
                  marginBottom: "10px",
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment style={{ margin: "1px" }} position="start">
                      <PersonIcon style={{ color: "grey" }} />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                error={errors["password"] ? true : false}
                helperText={errors["password"] ? errors.password[0] : null}
                id="signin-password"
                type="password"
                margin="dense"
                variant="outlined"
                label="Password"
                name="password"
                fullWidth
                value={formValues.password || ""}
                onChange={handleChange}
                classes={{ root: "adornedStart" }}
                style={{
                  width: "90%",
                  marginBottom: "2rem",
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment style={{ margin: "1px" }} position="start">
                      <LockIcon style={{ color: "grey" }} />
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                id="signin-button"
                type="submit"
                color="primary"
                size="medium"
                variant="contained"
                fullWidth
                style={{
                  width: "90%",
                  marginBottom: "2rem",
                }}
              >
                {status === "loading" ? (
                  <CircularProgress size={20} />
                ) : (
                  "Log in"
                )}
              </Button>

              <p>
                Forgot Password? &nbsp;
                <a href="/reset-password" style={{ textDecoration: "none" }}>
                  Reset here
                </a>
              </p>
            </Grid>
            <Grid item md={6} style={{ borderLeft: "3px solid lightGrey" }}>
              <div className={"logo"}>
                <img src={logoIcon} alt={"logo"} className={"logoImg"} />
              </div>
              <Typography
                id="signin-form-title"
                variant="h3"
                align="center"
                style={{ fontWeight: "bold" }}
              >
                {`{"SYSTEM ALIAS"}`}
                <br/>
                {`{"SYSTEM NAME"}`}
                {/* BOT SHARED SERVICES DEMO */}
              </Typography>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </div>
  );
};

export default Login;
