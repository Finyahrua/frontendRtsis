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
  AreaChart,
  Area,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ComposedChart,
  ScatterChart,
  Scatter,
} from "recharts";

const Dashboard = () => {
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

  const radarData = [
    { subject: "Speed", A: 120 },
    { subject: "Reliability", A: 98 },
    { subject: "Security", A: 86 },
    { subject: "Scalability", A: 99 },
    { subject: "Flexibility", A: 85 },
  ];

  const composedData = [
    { name: "Jan", uv: 400, pv: 240 },
    { name: "Feb", uv: 300, pv: 456 },
    { name: "Mar", uv: 200, pv: 139 },
    { name: "Apr", uv: 278, pv: 390 },
  ];

  const scatterData = [
    { x: 100, y: 200 },
    { x: 120, y: 100 },
    { x: 170, y: 300 },
    { x: 140, y: 250 },
    { x: 150, y: 400 },
  ];

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  return (
    <Box sx={{ p: 2 }}>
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
      <Grid container spacing={2} sx={{ mt: 2 }}>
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

        {/* New Charts Below */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Transaction Trend (Area)
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={timeseriesData}>
                  <defs>
                    <linearGradient
                      id="colorVolume"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" />
                  <YAxis />
                  <CartesianGrid strokeDasharray="3 3" />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="volume"
                    stroke="#8884d8"
                    fillOpacity={1}
                    fill="url(#colorVolume)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                System Capabilities Radar
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart outerRadius={90} data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" />
                  <PolarRadiusAxis />
                  <Radar
                    name="Metrics"
                    dataKey="A"
                    stroke="#8884d8"
                    fill="#8884d8"
                    fillOpacity={0.6}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Monthly Dual Metrics
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <ComposedChart data={composedData}>
                  <CartesianGrid stroke="#f5f5f5" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="pv" barSize={20} fill="#413ea0" />
                  <Line type="monotone" dataKey="uv" stroke="#ff7300" />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Error Distribution (Scatter)
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <ScatterChart>
                  <CartesianGrid />
                  <XAxis dataKey="x" name="Error Code" />
                  <YAxis dataKey="y" name="Occurrences" />
                  <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                  <Scatter name="Errors" data={scatterData} fill="#82ca9d" />
                </ScatterChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
