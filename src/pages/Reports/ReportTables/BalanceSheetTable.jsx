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

const BalanceSheetRow = ({ row, depth = 0 }) => {
  const isTopLevel = depth === 0;
  // Dynamic indentation mapping the depth
  const indent = depth * 24;

  return (
    <Fragment>
      <TableRow hover>
        <TableCell
          align="center"
          sx={{ fontWeight: isTopLevel ? "bold" : "normal" }}
        >
          {row.sNo}
        </TableCell>

        <TableCell
          align="left"
          sx={{
            fontWeight: isTopLevel ? "bold" : "normal",
            paddingLeft: `${16 + indent}px !important`,
          }}
        >
          {row.particular || row.particulars}
        </TableCell>

        <TableCell
          align="right"
          sx={{ fontWeight: isTopLevel ? "bold" : "normal" }}
        >
          {row.tshsAccts?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }) || "0.00"}
        </TableCell>

        <TableCell
          align="right"
          sx={{ fontWeight: isTopLevel ? "bold" : "normal" }}
        >
          {row.fxAccts?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }) || "0.00"}
        </TableCell>

        <TableCell
          align="right"
          sx={{ fontWeight: isTopLevel ? "bold" : "normal" }}
        >
          {row.tshsEqv?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }) || "0.00"}
        </TableCell>

        <TableCell
          align="right"
          sx={{ fontWeight: isTopLevel ? "bold" : "normal" }}
        >
          {row.totalTshs?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }) || "0.00"}
        </TableCell>
      </TableRow>

      {/* Recursively render child items if they exist */}
      {row.subItems &&
        row.subItems.length > 0 &&
        row.subItems.map((subItem, idx) => (
          <BalanceSheetRow
            key={`sub-${row.sNo}-${idx}`}
            row={subItem}
            depth={depth + 1}
          />
        ))}
    </Fragment>
  );
};

const BalanceSheetTable = ({ data, reportName }) => {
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
        <Typography variant="body1" fontWeight="bold">
          BANK CODE :
        </Typography>
        <Typography variant="body1" fontWeight="bold" mt={2}>
          BALANCE SHEET FOR THE MONTH OF :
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
            <TableRow
              sx={{
                backgroundColor: "#E1DAAF",
              }}
            >
              <TableCell align="center" width="5%">
                <strong>S/no</strong>
              </TableCell>
              <TableCell align="center" width="35%">
                <strong>Particulars</strong>
              </TableCell>
              <TableCell align="center" width="15%">
                <strong>TShs. Accts</strong>
              </TableCell>
              <TableCell align="center" width="15%">
                <strong>Fx. Accts</strong>
              </TableCell>
              <TableCell align="center" width="15%">
                <strong>TShs Equivalents</strong>
              </TableCell>
              <TableCell align="center" width="15%">
                <strong>Total TShs</strong>
              </TableCell>
            </TableRow>
            <TableRow sx={{ backgroundColor: "#f9fafb" }}>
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
            {data.map((row, index) => (
              <BalanceSheetRow key={`row-${index}`} row={row} depth={0} />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default BalanceSheetTable;
