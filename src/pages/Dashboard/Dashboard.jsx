import React from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Box,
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

const Dashboard = () => {
  // Sample data
  const kpiData = [
    { label: "Total Transactions", value: 12543 },
    { label: "Avg Approval Time", value: "2.4h" },
    { label: "Uptime %", value: "99.98%" },
  ];

  const timeseriesData = [
    { date: "2025-04-18", volume: 9800 },
    { date: "2025-04-19", volume: 11000 },
    { date: "2025-04-20", volume: 12500 },
    { date: "2025-04-21", volume: 13200 },
    { date: "2025-04-22", volume: 12800 },
    { date: "2025-04-23", volume: 14000 },
  ];

  const feesByCategory = [
    { category: "Accounts", value: 320 },
    { category: "Loans", value: 210 },
    { category: "Transfers", value: 450 },
    { category: "Cards", value: 150 },
  ];

  const marketShareData = [
    { name: "FSP A", value: 400 },
    { name: "FSP B", value: 300 },
    { name: "FSP C", value: 300 },
    { name: "FSP D", value: 200 },
  ];

  const topEndpoints = [
    { endpoint: "/api/payments", errors: 23 },
    { endpoint: "/api/auth", errors: 18 },
    { endpoint: "/api/fees", errors: 15 },
    { endpoint: "/api/users", errors: 12 },
    { endpoint: "/api/reports", errors: 9 },
  ];

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  return (
    <Box>
      {/* KPI Cards */}
      <Grid container spacing={2}>
        {kpiData.map((item) => (
          <Grid item xs={12} sm={4} key={item.label}>
            <Card>
              <CardContent>
                <Typography variant="subtitle2" color="textSecondary">
                  {item.label}
                </Typography>
                <Typography variant="h5">{item.value}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Graphs */}
      <Grid container spacing={2} style={{ marginTop: 16 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Daily Volume
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={timeseriesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="volume" stroke="#8884d8" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Fees by Category
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={feesByCategory}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                FSP Market Share
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={marketShareData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label
                  >
                    {marketShareData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Top 5 Error Endpoints
              </Typography>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Endpoint</TableCell>
                    <TableCell>Errors</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {topEndpoints.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{row.endpoint}</TableCell>
                      <TableCell>{row.errors}</TableCell>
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
