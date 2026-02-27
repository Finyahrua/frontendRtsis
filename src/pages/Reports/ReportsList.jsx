/* Reports Categories View — card groups + modal list (RTSIS style) */
import React, { useState, useEffect } from "react";
import gsap from "gsap";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  IconButton,
  TextField,
  InputAdornment,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AssessmentIcon from "@mui/icons-material/Assessment";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import InsightsIcon from "@mui/icons-material/Insights";
import SearchIcon from "@mui/icons-material/Search";
import "./Reports.css";
import ReportDetailsView from "./ReportDetailsView";

const reportGroups = [
  {
    key: "static",
    title: "Static Reports",
    description: "Institution structure and baseline supervisory statistics",
    icon: <AssessmentIcon fontSize="large" />,
    reports: [
      "ATM Count",
      "Branch Network",
      "FSP Registry",
      "Ownership Structure",
      "Licensed Products",
      "Agents and Subscribers",
      "Geographical Distribution of POSs",
      "Geographical Distribution of ATMs",
    ],
  },
  {
    key: "surveillance",
    title: "Surveillance Reports",
    description: "Ongoing prudential and compliance monitoring",
    icon: <InsightsIcon fontSize="large" />,
    reports: [
      "Liquidity Position",
      "Capital Adequacy",
      "Large Exposures",
      "Asset Quality",
      "Earnings & Profitability",
      "Net Open Position",
      "Balance Sheet",
      "Statement of Income and Expense",
    ],
  },
  {
    key: "earlywarning",
    title: "Early Warning Reports",
    description: "Risk indicators and supervisory triggers",
    icon: <WarningAmberIcon fontSize="large" />,
    reports: [
      "Liquidity Stress Signals",
      "Capital Deterioration",
      "Rapid Credit Growth",
      "FX Exposure Risk",
      "Funding Concentration",
    ],
  },
];

const ReportsCategories = () => {
  const [activeGroup, setActiveGroup] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedReport, setSelectedReport] = useState(null);

  useEffect(() => {
    if (!selectedReport) {
      gsap.fromTo(
        ".report-group-card",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.08, ease: "power2.out" },
      );
    }
  }, [selectedReport]);

  const handleCloseModal = () => {
    setActiveGroup(null);
    setSearchTerm("");
  };

  const handleSelectReport = (report) => {
    setSelectedReport(report);
    handleCloseModal();
  };

  const filteredReports =
    activeGroup?.reports.filter((r) =>
      r.toLowerCase().includes(searchTerm.toLowerCase()),
    ) || [];

  if (selectedReport) {
    return (
      <ReportDetailsView
        reportName={selectedReport}
        onBack={() => setSelectedReport(null)}
      />
    );
  }

  return (
    <Box className="reportsRoot">
      <Box className="reportsHeader">
        <Typography className="reportsTitle">Supervisory Reports</Typography>
        <Typography className="reportsSubtitle">
          Select a category to view available supervisory reports
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {reportGroups.map((grp) => (
          <Grid item xs={12} md={4} key={grp.key}>
            <Card
              className="report-group-card"
              onClick={() => setActiveGroup(grp)}
              elevation={0}
            >
              <CardContent>
                <Box className="reportGroupIcon">{grp.icon}</Box>
                <Typography className="reportGroupTitle">
                  {grp.title}
                </Typography>
                <Typography className="reportGroupDesc">
                  {grp.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog
        open={!!activeGroup}
        onClose={handleCloseModal}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          style: { borderRadius: 16 },
        }}
      >
        <DialogTitle className="reportDialogTitle">
          {activeGroup?.title}
          <IconButton
            onClick={handleCloseModal}
            className="reportDialogClose"
            size="small"
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          <TextField
            autoFocus
            fullWidth
            margin="dense"
            variant="outlined"
            placeholder={`Search ${activeGroup?.title}...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="reportSearchInput"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
              style: { borderRadius: 8, backgroundColor: "#f9fafb" },
            }}
          />
          <List>
            {filteredReports.length > 0 ? (
              filteredReports.map((rpt) => (
                <ListItemButton
                  key={rpt}
                  className="reportListItem"
                  onClick={() => handleSelectReport(rpt)}
                >
                  <ListItemText
                    primary={rpt}
                    secondary="Click to open report details"
                  />
                </ListItemButton>
              ))
            ) : (
              <Box p={3} textAlign="center">
                <Typography color="textSecondary">
                  No reports match your search
                </Typography>
              </Box>
            )}
          </List>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default ReportsCategories;
