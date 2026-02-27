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

const GeoDistributionATMsTable = ({ data, reportName }) => {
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
          "CONSOLIDATED REPORT FOR GEOGRAPHICAL DISTRIBUTION OF ATMs TRANSACTIONS BY REGION"}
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
            <TableRow sx={{ backgroundColor: "#8b7b52ff" }}>
              <TableCell align="center" rowSpan={3}>
                <strong>S/NO</strong>
              </TableCell>
              <TableCell align="left" rowSpan={3}>
                <strong>GEOGRAPHICAL AREA</strong>
              </TableCell>
              <TableCell align="center" colSpan={2}>
                <strong>
                  NUMBER of withdrawal
                  <br />
                  Transactions
                </strong>
              </TableCell>
              <TableCell align="center" colSpan={2}>
                <strong>
                  VALUE of
                  <br />
                  transactions
                </strong>
              </TableCell>
              <TableCell align="center" colSpan={2}>
                <strong>Deposit</strong>
              </TableCell>
            </TableRow>

            {/* Tier 2 Headers */}
            <TableRow sx={{ backgroundColor: "#f9fafb" }}>
              <TableCell align="center">
                <strong>Card based</strong>
              </TableCell>
              <TableCell align="center">
                <strong>Mobile based</strong>
              </TableCell>
              <TableCell align="center">
                <strong>
                  Card
                  <br />
                  based
                  <br />
                  (Tzs)
                </strong>
              </TableCell>
              <TableCell align="center">
                <strong>
                  Mobile
                  <br />
                  based
                  <br />
                  (Tzs)
                </strong>
              </TableCell>
              <TableCell align="center">
                <strong>
                  No of
                  <br />
                  Transac
                  <br />
                  tions
                </strong>
              </TableCell>
              <TableCell align="center">
                <strong>
                  Value
                  <br />
                  (Tzs)
                </strong>
              </TableCell>
            </TableRow>

            {/* Tier 3 Headers (Letters) */}
            <TableRow sx={{ backgroundColor: "#fcebe6" }}>
              <TableCell align="center" sx={{ color: "red" }}>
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
              <TableCell align="center">
                <strong>g</strong>
              </TableCell>
              <TableCell align="center">
                <strong>h</strong>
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
                    sx={{
                      color: isTotal ? "red" : "inherit",
                      fontWeight: isTotal ? "bold" : "normal",
                    }}
                  >
                    {row.withNumCard.toLocaleString()}
                  </TableCell>

                  <TableCell
                    align="right"
                    sx={{
                      color: isTotal ? "red" : "inherit",
                      fontWeight: isTotal ? "bold" : "normal",
                    }}
                  >
                    {row.withNumMobile.toLocaleString()}
                  </TableCell>

                  <TableCell
                    align="right"
                    sx={{
                      color: isTotal ? "red" : "inherit",
                      fontWeight: isTotal ? "bold" : "normal",
                    }}
                  >
                    {row.withValCard.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </TableCell>

                  <TableCell
                    align="right"
                    sx={{
                      color: isTotal ? "red" : "inherit",
                      fontWeight: isTotal ? "bold" : "normal",
                    }}
                  >
                    {row.withValMobile.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </TableCell>

                  <TableCell
                    align="right"
                    sx={{
                      color: isTotal ? "red" : "inherit",
                      fontWeight: isTotal ? "bold" : "normal",
                    }}
                  >
                    {row.depNum.toLocaleString()}
                  </TableCell>

                  <TableCell
                    align="right"
                    sx={{
                      color: isTotal ? "red" : "inherit",
                      fontWeight: isTotal ? "bold" : "normal",
                    }}
                  >
                    {row.depVal.toLocaleString(undefined, {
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

export default GeoDistributionATMsTable;
