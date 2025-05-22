import React, { useEffect, useState } from "react";
import "./components.css";
import {
  Alert,
  Typography,
  Button,
  CircularProgress,
  LinearProgress,
  TextField,
  Chip,
  Breadcrumbs,
  Link,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Tabs,
  Tab,
  Box,
  Avatar,
  Badge,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import NotificationsIcon from "@mui/icons-material/Notifications";

const Components = () => {
  const [tabValue, setTabValue] = useState(0);
  const [progress, setProgress] = useState(10);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 10));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="page-container">
      <h1 className="components-title">Alerts</h1>
      <div className="alerts">
        {["success", "info", "warning", "error"].map((type) => (
          <Alert
            key={type}
            severity={type}
            style={{ marginBottom: "1rem" }}
            onClose={() => alert(`closing ${type} alert`)}
          >
            <Typography>{`This is a ${type} alert message.`}</Typography>
          </Alert>
        ))}
      </div>

      <h1 className="components-title">Buttons</h1>
      <div className="button-row">
        <Button variant="contained" color="primary">
          Primary
        </Button>
        <Button variant="outlined" color="secondary">
          Secondary
        </Button>
        <Button variant="text" disabled>
          Disabled
        </Button>
      </div>

      <h1 className="components-title">Progress</h1>
      <div style={{ width: "100%", marginBottom: "1rem" }}>
        <Typography variant="subtitle2" gutterBottom>
          Circular Loader:
        </Typography>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <CircularProgress size={24} />
          <CircularProgress size={32} color="secondary" />
        </div>
      </div>

      <div style={{ width: "100%", marginBottom: "1rem" }}>
        <Typography variant="subtitle2" gutterBottom>
          Progress loader with percentage:
        </Typography>
        <Box display="flex" alignItems="center" gap={2}>
          <Box width="100%">
            <LinearProgress variant="determinate" value={progress} />
          </Box>
          <Typography
            variant="body2"
            color="text.secondary"
          >{`${progress}%`}</Typography>
        </Box>
      </div>

      <h1 className="components-title">Text Fields</h1>
      <div className="textfield-row">
        <TextField label="Standard" variant="standard" />
        <TextField label="Outlined" variant="outlined" />
        <TextField label="Filled" variant="filled" />
      </div>

      <h1 className="components-title">Chips</h1>
      <div className="chip-row">
        <Chip label="Default" />
        <Chip label="Clickable" onClick={() => alert("Clicked!")} />
        <Chip label="Deletable" onDelete={() => alert("Deleted!")} />
        <Chip label="Success" color="success" />
        <Chip label="Warning" color="warning" />
        <Chip label="Info" color="info" />
        <Chip label="Error" color="error" />
      </div>

      <h1 className="components-title">Breadcrumbs</h1>
      <Breadcrumbs separator="›" aria-label="breadcrumb">
        <Link underline="hover" color="inherit" href="#">
          Home
        </Link>
        <Link underline="hover" color="inherit" href="#">
          Dashboard
        </Link>
        <Typography color="text.primary">Profile</Typography>
      </Breadcrumbs>

      <h1 className="components-title">Accordion</h1>
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>What is this?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            This is a collapsible content section using Accordion.
          </Typography>
        </AccordionDetails>
      </Accordion>

      <h1 className="components-title">Tabs</h1>
      <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 2 }}>
        <Tabs value={tabValue} onChange={(e, val) => setTabValue(val)}>
          <Tab label="Tab 1" />
          <Tab label="Tab 2" />
        </Tabs>
        <Box p={2}>
          {tabValue === 0 && (
            <Typography>This is content for Tab 1.</Typography>
          )}
          {tabValue === 1 && (
            <Typography>This is content for Tab 2.</Typography>
          )}
        </Box>
      </Box>

      <h1 className="components-title">Avatars & Badges</h1>
      <div className="avatar-badge-row">
        <Avatar alt="User" src="https://i.pravatar.cc/40" />
        <Badge badgeContent={4} color="error">
          <NotificationsIcon />
        </Badge>
      </div>
    </div>
  );
};

export default Components;
