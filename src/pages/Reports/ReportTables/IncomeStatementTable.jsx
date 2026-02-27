import React, { Fragment } from "react";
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

const IncomeStatementRow = ({ row, depth = 0 }) => {
  const isTopLevel = depth === 0;
  // Specific catch for total summaries or standalone headers
  const isUppercaseOnly =
    row.particular === row.particular?.toUpperCase() && !isTopLevel;
  const indent = depth * 24;

  return (
    <Fragment>
      <TableRow hover>
        <TableCell
          align="center"
          sx={{
            fontWeight: isTopLevel ? "bold" : "normal",
            fontStyle: isTopLevel ? "italic" : "normal",
          }}
        >
          {row.sNo}
        </TableCell>

        <TableCell
          align="left"
          sx={{
            fontWeight: isTopLevel || isUppercaseOnly ? "bold" : "normal",
            fontStyle: isTopLevel ? "italic" : "normal",
            paddingLeft: `${16 + indent}px !important`,
          }}
        >
          {row.particular || row.particulars}
        </TableCell>

        <TableCell
          align="right"
          sx={{
            fontWeight: isTopLevel || isUppercaseOnly ? "bold" : "normal",
            fontStyle: isTopLevel ? "italic" : "normal",
          }}
        >
          {row.monthlyAmount?.toLocaleString(undefined, {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
          }) || "0"}
        </TableCell>

        <TableCell
          align="right"
          sx={{
            fontWeight: isTopLevel || isUppercaseOnly ? "bold" : "normal",
            fontStyle: isTopLevel ? "italic" : "normal",
          }}
        >
          {row.yearToDate?.toLocaleString(undefined, {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
          }) || "0"}
        </TableCell>
      </TableRow>

      {row.subItems &&
        row.subItems.length > 0 &&
        row.subItems.map((subItem, idx) => (
          <IncomeStatementRow
            key={`sub-${row.sNo}-${idx}`}
            row={subItem}
            depth={depth + 1}
          />
        ))}
    </Fragment>
  );
};

const IncomeStatementTable = ({ data, reportName }) => {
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
      {/* Required Form Headers */}
      <Box mb={3}>
        <Typography
          variant="body1"
          fontWeight="bold"
          sx={{ textTransform: "uppercase" }}
        >
          INSTITUTION NAME :
        </Typography>
        <Typography variant="body1" fontWeight="bold" mt={1}>
          BANK CODE :
        </Typography>
        <Typography variant="body1" fontWeight="bold" mt={2}>
          STATEMENT OF INCOME AND EXPENSE FOR THE MONTH OF :
        </Typography>
        <Typography variant="body2" mt={2}>
          BOT FORM 16-2 to be submitted Monthly
        </Typography>
        <Typography variant="body2" mt={2} mb={1}>
          (Amount in reported as 0.00)
        </Typography>
      </Box>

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
              <TableCell align="center" width="5%" sx={{ color: "white" }}>
                <strong>Sno</strong>
              </TableCell>
              <TableCell align="center" width="55%" sx={{ color: "white" }}>
                <strong>Particular</strong>
              </TableCell>
              <TableCell align="center" width="20%" sx={{ color: "white" }}>
                <strong>Monthly Amount</strong>
              </TableCell>
              <TableCell align="center" width="20%" sx={{ color: "white" }}>
                <strong>Year Todate Amount</strong>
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
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row, index) => (
              <IncomeStatementRow key={`row-${index}`} row={row} depth={0} />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default IncomeStatementTable;
