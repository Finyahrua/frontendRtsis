import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Grid,
  TextField,
  MenuItem,
  Card,
  CardContent,
  CircularProgress,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import DownloadIcon from "@mui/icons-material/Download";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import * as XLSX from "xlsx";

// Dynamic Table Components Registry
import DefaultTable from "./ReportTables/DefaultTable";
import AgentsSubscribersTable from "./ReportTables/AgentsSubscribersTable";
import GeoDistributionPOSsTable from "./ReportTables/GeoDistributionPOSsTable";
import GeoDistributionATMsTable from "./ReportTables/GeoDistributionATMsTable";
import IncomeStatementTable from "./ReportTables/IncomeStatementTable";
import BalanceSheetTable from "./ReportTables/BalanceSheetTable";
import ReportViewDialog from "./ReportViewDialog";

const fspOptions = [
  { value: "all", label: "All FSPs" },
  { value: "commercial", label: "Commercial Banks" },
  { value: "microfinance", label: "Microfinance Institutions" },
  { value: "sacco", label: "SACCOs" },
];

const mockDefaultDataGen = () => [
  {
    id: 1,
    date: "2023-10-01",
    institution: "Bank A",
    metric: 450000,
    status: "Stable",
  },
  {
    id: 2,
    date: "2023-10-02",
    institution: "Bank B",
    metric: 320000,
    status: "Warning",
  },
  {
    id: 3,
    date: "2023-10-03",
    institution: "MFI C",
    metric: 150000,
    status: "Stable",
  },
  {
    id: 4,
    date: "2023-10-04",
    institution: "SACCO D",
    metric: 85000,
    status: "Critical",
  },
  {
    id: 5,
    date: "2023-10-05",
    institution: "Bank E",
    metric: 650000,
    status: "Stable",
  },
];

const mockAgentsSubscribersDataGen = () => [
  {
    sNo: 1,
    nature: "Registered Accounts subscribers (live in the system)",
    total: 1000,
    mpesa: 400,
    airtel: 300,
    tigoPesa: 200,
    halopesa: 50,
    tPesa: 25,
    azamPesa: 25,
  },
  {
    sNo: 2,
    nature: "Active Accounts subscribers ( ≤ 90 days transactions)",
    total: 800,
    mpesa: 350,
    airtel: 250,
    tigoPesa: 150,
    halopesa: 30,
    tPesa: 10,
    azamPesa: 10,
  },
  {
    sNo: 3,
    nature: "Inactive Accounts subscribers (91 ≤ 149 days)",
    total: 100,
    mpesa: 30,
    airtel: 30,
    tigoPesa: 30,
    halopesa: 10,
    tPesa: 0,
    azamPesa: 0,
  },
  {
    sNo: 6,
    nature: "Registered Super Agents (live in the system)",
    total: 50,
    mpesa: 20,
    airtel: 20,
    tigoPesa: 10,
    halopesa: 0,
    tPesa: 0,
    azamPesa: 0,
  },
  {
    sNo: "",
    nature: "TOTAL",
    total: 1950,
    mpesa: 800,
    airtel: 600,
    tigoPesa: 390,
    halopesa: 90,
    tPesa: 35,
    azamPesa: 35,
  },
];

const mockGeoDataGen = () => {
  const regions = [
    "Arusha",
    "Pwani",
    "Dar es Salaam",
    "Dodoma",
    "Geita",
    "Iringa",
    "Kagera",
    "Katavi",
    "Kigoma",
    "Kilimanjaro",
    "Lindi",
    "Manyara",
    "Mara",
    "Mbeya",
    "Morogoro",
    "Mtwara",
    "Mwanza",
    "Njombe",
    "Rukwa",
    "Ruvuma",
    "Shinyanga",
    "Singida",
    "Simiyu",
    "Songwe",
    "Tabora",
    "Tanga",
    "Kaskazini Pemba",
    "Mjini Magharibi",
    "Kaskazini Unguja",
    "Kusini Unguja",
    "Kusini Pemba",
  ];

  const data = regions.map((area, index) => ({
    sNo: index + 1,
    area: area,
    // POS specific values
    fcVolume: 0,
    fcValue: 0.0,
    lcVolume: 0,
    lcValue: 0.0,
    // ATM specific values
    withNumCard: 0,
    withNumMobile: 0,
    withValCard: 0.0,
    withValMobile: 0.0,
    depNum: 0,
    depVal: 0.0,
  }));

  data.push({
    sNo: "",
    area: "Total",
    fcVolume: 0,
    fcValue: 0.0,
    lcVolume: 0,
    lcValue: 0.0,
    withNumCard: 0,
    withNumMobile: 0,
    withValCard: 0.0,
    withValMobile: 0.0,
    depNum: 0,
    depVal: 0.0,
  });

  return data;
};

const mockIncomeStatementDataGen = () => [
  {
    sNo: "1",
    particular: "1. INTEREST INCOME",
    monthlyAmount: 6450000,
    yearToDate: 6450000,
    subItems: [
      {
        sNo: "2",
        particular: "a. Interest - Loans, Advances & Overdraft",
        monthlyAmount: 3200000,
        yearToDate: 3200000,
      },
      {
        sNo: "3",
        particular: "b. Interest - Inter bank Loans Receivable",
        monthlyAmount: 1500000,
        yearToDate: 1500000,
      },
      {
        sNo: "4",
        particular: "c. Interest - Investments in Debt Securities",
        monthlyAmount: 1750000,
        yearToDate: 1750000,
      },
      {
        sNo: "5",
        particular: "d. Interest - Other Gov't Obligations",
        monthlyAmount: 0,
        yearToDate: 0,
      },
    ],
  },
  {
    sNo: "9",
    particular: "2. INTEREST EXPENSE",
    monthlyAmount: 1200000,
    yearToDate: 1200000,
    subItems: [
      {
        sNo: "10",
        particular: "a. Interest - Deposits from the Public",
        monthlyAmount: 900000,
        yearToDate: 900000,
      },
      {
        sNo: "11",
        particular: "b. Interest - Government Deposits",
        monthlyAmount: 300000,
        yearToDate: 300000,
      },
    ],
  },
  {
    sNo: "17",
    particular: "3. NET INTEREST INCOME (1 less 2)",
    monthlyAmount: 5250000,
    yearToDate: 5250000,
  },
  {
    sNo: "20",
    particular: "6. NON-INTEREST INCOME",
    monthlyAmount: 850000,
    yearToDate: 850000,
    subItems: [
      {
        sNo: "21",
        particular: "a. Foreign Exchange Trading Profit / (Loss)",
        monthlyAmount: 400000,
        yearToDate: 400000,
      },
    ],
  },
  {
    sNo: "31",
    particular: "7. NON-INTEREST EXPENSES",
    monthlyAmount: 2100000,
    yearToDate: 2100000,
    subItems: [
      {
        sNo: "32",
        particular: "a. Officers' Salaries and benefits",
        monthlyAmount: 1200000,
        yearToDate: 1200000,
      },
    ],
  },
  {
    sNo: "46",
    particular: "8. OPERATING INCOME",
    monthlyAmount: 4000000,
    yearToDate: 4000000,
  },
];

const mockBalanceSheetDataGen = () => [
  {
    sNo: "1",
    particular: "1. CASH",
    tshsAccts: 500000,
    fxAccts: 150000,
    tshsEqv: 350000,
    totalTshs: 1000000,
  },
  {
    sNo: "2",
    particular: "2. BALANCES WITH BANK OF TANZANIA",
    tshsAccts: 2000000,
    fxAccts: 500000,
    tshsEqv: 1100000,
    totalTshs: 3600000,
    subItems: [
      {
        sNo: "3",
        particular: "a. Statutory Minimum Reserve",
        tshsAccts: 1500000,
        fxAccts: 0,
        tshsEqv: 0,
        totalTshs: 1500000,
      },
      {
        sNo: "4",
        particular: "b. Current Account",
        tshsAccts: 500000,
        fxAccts: 500000,
        tshsEqv: 1100000,
        totalTshs: 2100000,
      },
    ],
  },
  {
    sNo: "6",
    particular:
      "3. BALANCES WITH OTHER BANKS and FINANCIAL INSTITUTIONS - NET (sum a:b minus c)",
    tshsAccts: 800000,
    fxAccts: 200000,
    tshsEqv: 450000,
    totalTshs: 1450000,
    subItems: [
      {
        sNo: "7",
        particular: "a. Banks In Tanzania",
        tshsAccts: 800000,
        fxAccts: 0,
        tshsEqv: 0,
        totalTshs: 800000,
      },
      {
        sNo: "8",
        particular: "b. Banks Abroad(sum i:ii)",
        tshsAccts: 0,
        fxAccts: 200000,
        tshsEqv: 450000,
        totalTshs: 650000,
        subItems: [
          {
            sNo: "9",
            particular: "i)Fixed deposit/investment A/C",
            tshsAccts: 0,
            fxAccts: 150000,
            tshsEqv: 337500,
            totalTshs: 487500,
          },
          {
            sNo: "10",
            particular: "ii)Other A/C",
            tshsAccts: 0,
            fxAccts: 50000,
            tshsEqv: 112500,
            totalTshs: 162500,
          },
        ],
      },
    ],
  },
  {
    sNo: "24",
    particular: "7. LOANS ADVANCES AND OVERDRAFT-NET(sum a:d minus e minus f)",
    tshsAccts: 12000000,
    fxAccts: 3000000,
    tshsEqv: 6750000,
    totalTshs: 21750000,
  },
];

const TABLE_REGISTRY = {
  "Agents and Subscribers": AgentsSubscribersTable,
  "Geographical Distribution of POSs": GeoDistributionPOSsTable,
  "Geographical Distribution of ATMs": GeoDistributionATMsTable,
  "Statement of Income and Expense": IncomeStatementTable,
  "Balance Sheet": BalanceSheetTable,
  default: DefaultTable,
};

const ReportDetailsView = ({ reportName, onBack }) => {
  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    fsp: "all",
  });
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [pdfOpen, setPdfOpen] = useState(false);

  const TableComponent =
    TABLE_REGISTRY[reportName] || TABLE_REGISTRY["default"];

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleGenerate = () => {
    setLoading(true);
    // Simulate API call to fetch report data
    setTimeout(() => {
      if (reportName === "Agents and Subscribers") {
        setData(mockAgentsSubscribersDataGen());
      } else if (reportName.includes("Geographical")) {
        setData(mockGeoDataGen());
      } else if (reportName === "Statement of Income and Expense") {
        setData(mockIncomeStatementDataGen());
      } else if (reportName === "Balance Sheet") {
        setData(mockBalanceSheetDataGen());
      } else {
        setData(mockDefaultDataGen());
      }
      setLoading(false);
    }, 1200);
  };

  const handleExportExcel = () => {
    if (!data) return;
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Report Data");
    XLSX.writeFile(workbook, `${reportName.replace(/\s+/g, "_")}_Report.xlsx`);
  };

  const handleExportPDF = () => {
    setPdfOpen(true);
  };

  return (
    <Box className="reportDetailsRoot">
      <Box display="flex" alignItems="center" mb={3} className="no-print">
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={onBack}
          sx={{ mr: 2, color: "#6b7280" }}
        >
          Back
        </Button>
        <Typography variant="h5" fontWeight="bold" color="#1f2937">
          {reportName}
        </Typography>
      </Box>

      <Card
        className="report-filter-card no-print"
        elevation={0}
        sx={{ mb: 4 }}
      >
        <CardContent>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} sm={3}>
              <TextField
                fullWidth
                type="date"
                label="Start Date"
                name="startDate"
                value={filters.startDate}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
                size="small"
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                fullWidth
                type="date"
                label="End Date"
                name="endDate"
                value={filters.endDate}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
                size="small"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                select
                fullWidth
                label="Select FSP"
                name="fsp"
                value={filters.fsp}
                onChange={handleChange}
                size="small"
              >
                {fspOptions.map((opt) => (
                  <MenuItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={2}>
              <Button
                fullWidth
                variant="contained"
                color="primary"
                onClick={handleGenerate}
                disabled={loading}
                startIcon={
                  loading ? (
                    <CircularProgress size={20} color="inherit" />
                  ) : (
                    <PlayArrowIcon />
                  )
                }
                sx={{ height: "40px", borderRadius: 2 }}
              >
                {loading ? "Running..." : "Generate"}
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Results Area */}
      {data && (
        <Card className="report-results-card print-area" elevation={0}>
          <CardContent>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              mb={2}
              className="no-print"
            >
              <Typography variant="h6" fontWeight="600" color="#374151">
                Report Results
              </Typography>
              <Box>
                <Button
                  startIcon={<DownloadIcon />}
                  variant="outlined"
                  size="small"
                  onClick={handleExportExcel}
                  sx={{ mr: 1, borderColor: "#d1d5db", color: "#4b5563" }}
                >
                  Excel
                </Button>
                <Button
                  startIcon={<PictureAsPdfIcon />}
                  variant="outlined"
                  size="small"
                  onClick={handleExportPDF}
                  sx={{ borderColor: "#d1d5db", color: "#4b5563" }}
                >
                  PDF
                </Button>
              </Box>
            </Box>

            <Typography
              variant="h5"
              mb={3}
              className="print-only"
              style={{ display: "none" }}
            >
              {reportName} - Generated Results
            </Typography>

            {/* Dynamic Rendering of Table based on Registry Map */}
            <Box
              sx={{
                maxHeight: "calc(100vh - 350px)",
                overflowY: "auto",
                overflowX: "auto",
                pr: 1,
                mt: 2,
              }}
            >
              <TableComponent data={data} reportName={reportName} />
            </Box>
          </CardContent>
        </Card>
      )}

      {pdfOpen && (
        <ReportViewDialog
          open={pdfOpen}
          handleClose={() => setPdfOpen(false)}
          reportName={reportName}
          data={data}
        />
      )}
    </Box>
  );
};

export default ReportDetailsView;
