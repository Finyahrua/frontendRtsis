import React, { useEffect } from "react";
import gsap from "gsap";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import "./Dashboard.css";

const Dashboard = () => {
  /* ===== Supervisory KPIs ===== */
  const kpiData = [
    { label: "Active FSPs", value: 124 },
    { label: "Avg Liquidity Ratio", value: "32.4%" },
    { label: "Avg Capital Adequacy", value: "18.9%" },
    { label: "NOP Breaches", value: 3 },
  ];

  /* ===== Time-series Prudential Indicators ===== */
  const prudentialTrend = [
    { period: "Jan", liquidity: 30.2, capital: 18.1 },
    { period: "Feb", liquidity: 31.5, capital: 18.4 },
    { period: "Mar", liquidity: 29.8, capital: 17.9 },
    { period: "Apr", liquidity: 32.1, capital: 18.7 },
    { period: "May", liquidity: 33.4, capital: 19.1 },
    { period: "Jun", liquidity: 32.9, capital: 18.9 },
  ];

  /* ===== FSP Sector Distribution ===== */
  const sectorDistribution = [
    { sector: "Banks", value: 28 },
    { sector: "Microfinance", value: 46 },
    { sector: "Insurance", value: 22 },
    { sector: "Pension", value: 18 },
  ];

  /* ===== Asset Share ===== */
  const assetShare = [
    { name: "Tier 1 Banks", value: 52 },
    { name: "Tier 2 Banks", value: 27 },
    { name: "Tier 3 Banks", value: 12 },
    { name: "Microfinance", value: 9 },
  ];

  /* ===== NOP Breach Table ===== */
  const nopBreaches = [
    { fsp: "Bank A", breaches: 3 },
    { fsp: "Bank B", breaches: 2 },
    { fsp: "Bank C", breaches: 1 },
    { fsp: "MFI D", breaches: 1 },
    { fsp: "Bank E", breaches: 1 },
  ];

  const COLORS = ["#dab567", "#82ca9d", "#8884d8", "#ffc658"];

  /* GSAP entry */
  useEffect(() => {
    gsap.fromTo(
      ".dashboard-card",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: "power2.out" },
    );
  }, []);

  return (
    <Box className="dashboardRoot">
      {/* Header */}
      <Box className="dashboardHeader">
        <Typography className="dashboardTitle">Supervisory Overview</Typography>
        <Typography className="dashboardUpdated">
          Latest supervisory cycle
        </Typography>
      </Box>

      {/* KPI */}
      <Grid container spacing={3}>
        {kpiData.map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item.label}>
            <Card className="dashboard-card kpiCard">
              <CardContent>
                <Typography className="kpiLabel">{item.label}</Typography>
                <Typography className="kpiValue">{item.value}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Charts */}
      <Grid container spacing={3} className="dashboardSection">
        {/* Prudential trend */}
        <Grid item xs={12} md={6}>
          <Card className="dashboard-card">
            <CardContent>
              <Typography className="chartTitle">
                Liquidity & Capital Trend
              </Typography>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={prudentialTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="period" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="liquidity"
                    stroke="#8884d8"
                    name="Liquidity %"
                  />
                  <Line
                    type="monotone"
                    dataKey="capital"
                    stroke="#82ca9d"
                    name="Capital %"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Sector distribution */}
        <Grid item xs={12} md={6}>
          <Card className="dashboard-card">
            <CardContent>
              <Typography className="chartTitle">
                FSP Sector Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={sectorDistribution}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="sector" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#82ca9d" name="FSP Count" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Asset share */}
        <Grid item xs={12} md={6}>
          <Card className="dashboard-card">
            <CardContent>
              <Typography className="chartTitle">
                Banking Asset Share
              </Typography>
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie
                    data={assetShare}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label
                  >
                    {assetShare.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* NOP breaches */}
        <Grid item xs={12} md={6}>
          <Card className="dashboard-card">
            <CardContent>
              <Typography className="chartTitle">
                Net Open Position Breaches
              </Typography>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>FSP</TableCell>
                    <TableCell>Breaches</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {nopBreaches.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{row.fsp}</TableCell>
                      <TableCell>{row.breaches}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
