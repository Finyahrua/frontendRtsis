import React from "react";
import "./components.css";
import { Alert, Typography } from "@mui/material";

const Components = () => {
  return (
    <div className="page-container">
      <h1 className="components-title">Alerts</h1>
      {/* These are default MUI alert componets, for customizations visit https://mui.com/material-ui/react-alert/ */}
      <div className="alerts">
        <Alert
          severity="success"
          style={{ marginBottom: "1rem" }}
          onClose={() => console.log("closing alert")}
        >
          <Typography>
            Here is a gentle confirmation that your action was successful.
          </Typography>
        </Alert>
        <Alert
          severity="info"
          style={{ marginBottom: "1rem" }}
          onClose={() => console.log("closing alert")}
        >
          <Typography>Here is a more info on your action.</Typography>
        </Alert>
        <Alert
          severity="warning"
          style={{ marginBottom: "1rem" }}
          onClose={() => console.log("closing alert")}
        >
          <Typography>Here is a gentle warning on your action.</Typography>
        </Alert>
        <Alert
          severity="error"
          style={{ marginBottom: "1rem" }}
          onClose={() => console.log("closing alert")}
        >
          <Typography>This informs that your task was unsuccessful.</Typography>
        </Alert>
      </div>
    </div>
  );
};

export default Components;
