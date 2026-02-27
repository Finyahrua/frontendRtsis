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

const AgentsSubscribersTable = ({ data, reportName }) => {
  if (!data || data.length === 0) {
    return (
      <Box p={3} textAlign="center">
        <Typography color="textSecondary">
          No data available for Agents and Subscribers.
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography
        variant="h6"
        fontWeight="bold"
        color="black"
        mb={2}
        sx={{ textTransform: "uppercase" }}
      >
        {reportName || "Consolidated Report for Agents and Subscribers"}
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
            <TableRow sx={{ backgroundColor: "#8b7b52ff" }}>
              <TableCell align="center">
                <strong>S/No</strong>
              </TableCell>
              <TableCell>
                <strong>Nature of Transaction</strong>
              </TableCell>
              <TableCell align="center">
                <strong>Total Number</strong>
              </TableCell>
              <TableCell align="center">
                <strong>M-Pesa Number</strong>
              </TableCell>
              <TableCell align="center">
                <strong>Airtel Number</strong>
              </TableCell>
              <TableCell align="center">
                <strong>Tigo Pesa Number</strong>
              </TableCell>
              <TableCell align="center">
                <strong>Halopesa Number</strong>
              </TableCell>
              <TableCell align="center">
                <strong>T-Pesa Number</strong>
              </TableCell>
              <TableCell align="center">
                <strong>AzamPesa Number</strong>
              </TableCell>
            </TableRow>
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
              <TableCell align="center">
                <strong>g</strong>
              </TableCell>
              <TableCell align="center">
                <strong>h</strong>
              </TableCell>
              <TableCell align="center">
                <strong>i</strong>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row, index) => {
              const highlightsSystem =
                row.nature.includes("live in the system");
              const isTotal = row.nature === "TOTAL";

              return (
                <TableRow
                  key={index}
                  hover
                  sx={{
                    backgroundColor: isTotal ? "#fcebe6" : "inherit",
                  }}
                >
                  <TableCell align="center">{isTotal ? "" : row.sNo}</TableCell>
                  <TableCell
                    sx={{
                      color: isTotal ? "red" : "inherit",
                      fontWeight: isTotal ? "bold" : "normal",
                    }}
                  >
                    {highlightsSystem ? (
                      <span>
                        {row.nature.replace(" (live in the system)", "")}
                        <span style={{ color: "red" }}>
                          {" "}
                          (live in the system)
                        </span>
                      </span>
                    ) : (
                      row.nature
                    )}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      color: isTotal ? "red" : "inherit",
                      fontWeight: isTotal ? "bold" : "normal",
                    }}
                  >
                    {row.total}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      color: isTotal ? "red" : "inherit",
                      fontWeight: isTotal ? "bold" : "normal",
                    }}
                  >
                    {row.mpesa}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      color: isTotal ? "red" : "inherit",
                      fontWeight: isTotal ? "bold" : "normal",
                    }}
                  >
                    {row.airtel}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      color: isTotal ? "red" : "inherit",
                      fontWeight: isTotal ? "bold" : "normal",
                    }}
                  >
                    {row.tigoPesa}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      color: isTotal ? "red" : "inherit",
                      fontWeight: isTotal ? "bold" : "normal",
                    }}
                  >
                    {row.halopesa}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      color: isTotal ? "red" : "inherit",
                      fontWeight: isTotal ? "bold" : "normal",
                    }}
                  >
                    {row.tPesa}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      color: isTotal ? "red" : "inherit",
                      fontWeight: isTotal ? "bold" : "normal",
                    }}
                  >
                    {row.azamPesa}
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

export default AgentsSubscribersTable;
