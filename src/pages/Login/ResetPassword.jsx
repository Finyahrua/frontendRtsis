/* eslint-disable no-unused-vars */
import LockIcon from "@mui/icons-material/Lock";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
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
import logoIcon from "../../assets/images/logo.png";
import "./Login.css";

const ResetPassword = () => {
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
    // redirection logic to login after password reset
  }, []);

  const handleSubmit = () => {
    window.location.replace("/login");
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
              <p style={{ fontSize: "1.5em" }}> Reset Password </p>
              <TextField
                error={errors["newPassword"] ? true : false}
                helperText={
                  errors["newPassword"] ? errors.newPassword[0] : null
                }
                type="password"
                variant="outlined"
                margin="dense"
                label="New Password"
                name="newPassword"
                id="new-password"
                classes={{ root: "adornedStart" }}
                fullWidth
                value={formValues.newPassword || ""}
                onChange={handleChange}
                style={{
                  width: "90%",
                  marginTop: "2rem",
                  marginBottom: "10px",
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment style={{ margin: "1px" }} position="start">
                      <LockIcon style={{ color: "grey" }} />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                error={errors["confirmPassword"] ? true : false}
                helperText={
                  errors["confirmPassword"] ? errors.confirmPassword[0] : null
                }
                id="confirm-password"
                type="password"
                margin="dense"
                variant="outlined"
                label="Confirm Password"
                name="confirmPassword"
                fullWidth
                value={formValues.confirmPassword || ""}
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
                  "Reset password"
                )}
              </Button>

              <p>
                <a
                  href="/login"
                  style={{
                    textDecoration: "none",
                  }}
                >
                  <ArrowBackIosNewIcon
                    style={{
                      verticalAlign: "middle",
                      marginRight: "5px",
                      fontSize: "0.8rem",
                    }}
                  />
                  <span style={{ verticalAlign: "top" }}>Back to Login</span>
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

export default ResetPassword;
