import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
} from "@mui/material";

const GeoDistributionPOSsTable = ({ data, reportName }) => {
  if (!data || data.length === 0) {
    return (
      <Box p={3} textAlign="center">
        <Typography color="textSecondary">
          No data available for {reportName}.
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography
        variant="h6"
        fontWeight="bold"
        color="error"
        mb={2}
        sx={{ textTransform: "uppercase" }}
      >
        {reportName ||
          "CONSOLIDATED REPORT FOR GEOGRAPHICAL DISTRIBUTION OF POSs TRANSACTIONS BY REGION"}
      </Typography>

      <TableContainer
        component={Paper}
        elevation={0}
        variant="outlined"
        sx={{ borderRadius: 2 }}
      >
        <Table
          size="small"
          sx={{
            "& .MuiTableCell-root": {
              borderRight: "1px solid rgba(224, 224, 224, 1)",
            },
            "& .MuiTableRow-root:last-child .MuiTableCell-root": {
              borderBottom: "1px solid rgba(224, 224, 224, 1)",
            },
          }}
        >
          <TableHead>
            {/* Tier 1 Headers */}
            <TableRow sx={{ backgroundColor: "#f9fafb" }}>
              <TableCell align="center" rowSpan={3}>
                <strong>S/NO</strong>
              </TableCell>
              <TableCell align="left" rowSpan={3}>
                <strong>GEOGRAPHICAL AREA</strong>
              </TableCell>
              <TableCell align="center" colSpan={2}>
                <strong>FOREIGN CURRENCY</strong>
              </TableCell>
              <TableCell align="center" colSpan={2}>
                <strong>LOCAL CURRENCY</strong>
              </TableCell>
            </TableRow>

            {/* Tier 2 Headers */}
            <TableRow sx={{ backgroundColor: "#8b7b52ff" }}>
              <TableCell align="center">
                <strong>
                  VOLUME (No.of
                  <br />
                  Transactions)
                </strong>
              </TableCell>
              <TableCell align="center">
                <strong>
                  VALUE (TZS
                  <br />
                  Eqv)
                </strong>
              </TableCell>
              <TableCell align="center">
                <strong>
                  VOLUME (No.of
                  <br />
                  Transactions)
                </strong>
              </TableCell>
              <TableCell align="center">
                <strong>VALUE</strong>
              </TableCell>
            </TableRow>

            {/* Tier 3 Headers (Letters) */}
            <TableRow sx={{ backgroundColor: "#fcebe6" }}>
              <TableCell align="center">
                <strong>a</strong>
              </TableCell>
              <TableCell align="center">
                <strong>b</strong>
              </TableCell>
              <TableCell align="center">
                <strong>c</strong>
              </TableCell>
              <TableCell align="center">
                <strong>d</strong>
              </TableCell>
              <TableCell align="center">
                <strong>e</strong>
              </TableCell>
              <TableCell align="center">
                <strong>f</strong>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row, index) => {
              const isSongwe = row.area.toLowerCase() === "songwe";
              const isTotal = row.area.toLowerCase() === "total";

              return (
                <TableRow
                  key={index}
                  hover
                  sx={{
                    backgroundColor: isTotal ? "#f9fafb" : "inherit",
                  }}
                >
                  <TableCell
                    align="center"
                    sx={{
                      color: isSongwe ? "red" : "inherit",
                      fontWeight: isTotal ? "bold" : "normal",
                    }}
                  >
                    {isTotal ? "" : isSongwe ? "24" : row.sNo}
                  </TableCell>

                  <TableCell
                    align="left"
                    sx={{
                      color: isSongwe ? "red" : "inherit",
                      fontWeight: isTotal ? "bold" : "normal",
                    }}
                  >
                    {row.area}
                  </TableCell>

                  <TableCell
                    align="right"
                    sx={{ fontWeight: isTotal ? "bold" : "normal" }}
                  >
                    {row.fcVolume.toLocaleString()}
                  </TableCell>

                  <TableCell
                    align="right"
                    sx={{ fontWeight: isTotal ? "bold" : "normal" }}
                  >
                    {row.fcValue.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </TableCell>

                  <TableCell
                    align="right"
                    sx={{ fontWeight: isTotal ? "bold" : "normal" }}
                  >
                    {row.lcVolume.toLocaleString()}
                  </TableCell>

                  <TableCell
                    align="right"
                    sx={{ fontWeight: isTotal ? "bold" : "normal" }}
                  >
                    {row.lcValue.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default GeoDistributionPOSsTable;
