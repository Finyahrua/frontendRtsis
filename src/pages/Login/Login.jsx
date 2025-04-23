/* eslint-disable no-unused-vars */
import LockIcon from "@mui/icons-material/Lock";
import PersonIcon from "@mui/icons-material/Person";
import {
  Button,
  CircularProgress,
  Grid,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import Paper from "@mui/material/Paper";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logoIcon from "../../assets/images/logo.png";
import "./Login.css";

const Login = () => {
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

  useEffect(() => {
    // redirection logic to dashboard
  }, []);

  const handleSubmit = () => {
    console.log("Submit logic");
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
          {/* show an error for the case o f login errors */}
          {/* {error?.message && (
            <Alert
              severity="error"
              style={{ marginBottom: "1rem" }}
              onClose={() => console.log("closing alert")}
            >
              <Typography className="snackbar-text">{error.message}</Typography>
            </Alert>
          )} */}

          <Grid container spacing={1}>
            <Grid item md={6}>
              <p style={{ fontSize: "1.5em" }}> Login Form </p>

              <TextField
                error={errors["email"] ? true : false}
                helperText={errors["email"] ? errors.email[0] : null}
                type="text"
                variant="outlined"
                margin="dense"
                label="Email"
                name="email"
                id="signin-email"
                classes={{ root: "adornedStart" }}
                fullWidth
                value={formValues.email || ""}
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
                <a href="#" style={{ textDecoration: "none" }}>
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
                {`{"SYSTEM NAME"}`}
              </Typography>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </div>
  );
};

export default Login;
