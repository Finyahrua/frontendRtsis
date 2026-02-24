import React, { useState } from 'react';
import { 
  Box, Typography, Button, Grid, TextField, MenuItem, 
  Card, CardContent, CircularProgress
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import DownloadIcon from '@mui/icons-material/Download';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import * as XLSX from 'xlsx';

// Dynamic Table Components Registry
import DefaultTable from './ReportTables/DefaultTable';
import AgentsSubscribersTable from './ReportTables/AgentsSubscribersTable';
import GeoDistributionPOSsTable from './ReportTables/GeoDistributionPOSsTable';
import GeoDistributionATMsTable from './ReportTables/GeoDistributionATMsTable';
import ReportViewDialog from './ReportViewDialog';

const fspOptions = [
  { value: 'all', label: 'All FSPs' },
  { value: 'commercial', label: 'Commercial Banks' },
  { value: 'microfinance', label: 'Microfinance Institutions' },
  { value: 'sacco', label: 'SACCOs' },
];

const mockDefaultDataGen = () => [
  { id: 1, date: '2023-10-01', institution: 'Bank A', metric: 450000, status: 'Stable' },
  { id: 2, date: '2023-10-02', institution: 'Bank B', metric: 320000, status: 'Warning' },
  { id: 3, date: '2023-10-03', institution: 'MFI C', metric: 150000, status: 'Stable' },
  { id: 4, date: '2023-10-04', institution: 'SACCO D', metric: 85000, status: 'Critical' },
  { id: 5, date: '2023-10-05', institution: 'Bank E', metric: 650000, status: 'Stable' },
];

const mockAgentsSubscribersDataGen = () => [
  { sNo: 1, nature: 'Registered Accounts subscribers (live in the system)', total: 1000, mpesa: 400, airtel: 300, tigoPesa: 200, halopesa: 50, tPesa: 25, azamPesa: 25 },
  { sNo: 2, nature: 'Active Accounts subscribers ( ≤ 90 days transactions)', total: 800, mpesa: 350, airtel: 250, tigoPesa: 150, halopesa: 30, tPesa: 10, azamPesa: 10 },
  { sNo: 3, nature: 'Inactive Accounts subscribers (91 ≤ 149 days)', total: 100, mpesa: 30, airtel: 30, tigoPesa: 30, halopesa: 10, tPesa: 0, azamPesa: 0 },
  { sNo: 6, nature: 'Registered Super Agents (live in the system)', total: 50, mpesa: 20, airtel: 20, tigoPesa: 10, halopesa: 0, tPesa: 0, azamPesa: 0 },
  { sNo: '', nature: 'TOTAL', total: 1950, mpesa: 800, airtel: 600, tigoPesa: 390, halopesa: 90, tPesa: 35, azamPesa: 35 },
];

const mockGeoDataGen = () => {
    const regions = [
      "Arusha", "Pwani", "Dar es Salaam", "Dodoma", "Geita", 
      "Iringa", "Kagera", "Katavi", "Kigoma", "Kilimanjaro", 
      "Lindi", "Manyara", "Mara", "Mbeya", "Morogoro",
      "Mtwara", "Mwanza", "Njombe", "Rukwa", "Ruvuma",
      "Shinyanga", "Singida", "Simiyu", "Songwe", "Tabora",
      "Tanga", "Kaskazini Pemba", "Mjini Magharibi", "Kaskazini Unguja",
      "Kusini Unguja", "Kusini Pemba"
    ];
    
    const data = regions.map((area, index) => ({
      sNo: index + 1,
      area: area,
      // POS specific values
      fcVolume: 0, fcValue: 0.00,
      lcVolume: 0, lcValue: 0.00,
      // ATM specific values
      withNumCard: 0, withNumMobile: 0,
      withValCard: 0.00, withValMobile: 0.00,
      depNum: 0, depVal: 0.00
    }));

    data.push({
      sNo: '', area: 'Total',
      fcVolume: 0, fcValue: 0.00, lcVolume: 0, lcValue: 0.00,
      withNumCard: 0, withNumMobile: 0, withValCard: 0.00, withValMobile: 0.00, depNum: 0, depVal: 0.00
    });

    return data;
};

const TABLE_REGISTRY = {
  "Agents and Subscribers": AgentsSubscribersTable,
  "Geographical Distribution of POSs": GeoDistributionPOSsTable,
  "Geographical Distribution of ATMs": GeoDistributionATMsTable,
  "default": DefaultTable,
};

const ReportDetailsView = ({ reportName, onBack }) => {
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    fsp: 'all'
  });
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [pdfOpen, setPdfOpen] = useState(false);

  const TableComponent = TABLE_REGISTRY[reportName] || TABLE_REGISTRY["default"];

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleGenerate = () => {
    setLoading(true);
    // Simulate API call to fetch report data. Return different mocks depending on report explicitly for testing
    setTimeout(() => {
      if (reportName === "Agents and Subscribers") {
        setData(mockAgentsSubscribersDataGen());
      } else if (reportName.includes("Geographical")) {
        setData(mockGeoDataGen());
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
    XLSX.writeFile(workbook, `${reportName.replace(/\s+/g, '_')}_Report.xlsx`);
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
           sx={{ mr: 2, color: '#6b7280' }}
         >
           Back
         </Button>
         <Typography variant="h5" fontWeight="bold" color="#1f2937">
           {reportName}
         </Typography>
      </Box>

      <Card className="report-filter-card no-print" elevation={0} sx={{ mb: 4 }}>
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
                startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <PlayArrowIcon />}
                sx={{ height: '40px', borderRadius: 2 }}
              >
                {loading ? 'Running...' : 'Generate'}
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Results Area */}
      {data && (
        <Card className="report-results-card print-area" elevation={0}>
          <CardContent>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2} className="no-print">
              <Typography variant="h6" fontWeight="600" color="#374151">Report Results</Typography>
              <Box>
                <Button 
                  startIcon={<DownloadIcon />} 
                  variant="outlined" 
                  size="small" 
                  onClick={handleExportExcel}
                  sx={{ mr: 1, borderColor: '#d1d5db', color: '#4b5563' }}
                >
                  Excel
                </Button>
                <Button 
                  startIcon={<PictureAsPdfIcon />} 
                  variant="outlined" 
                  size="small" 
                  onClick={handleExportPDF}
                  sx={{ borderColor: '#d1d5db', color: '#4b5563' }}
                >
                  PDF
                </Button>
              </Box>
            </Box>

            <Typography variant="h5" mb={3} className="print-only" style={{ display: 'none' }}>
               {reportName} - Generated Results
            </Typography>

            {/* Dynamic Rendering of Table based on Registry Map */}
            <TableComponent data={data} reportName={reportName} />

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
