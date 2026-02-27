import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Typography,
} from "@mui/material";

const DefaultTable = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <Box p={3} textAlign="center">
        <Typography color="textSecondary">
          No data available for this report.
        </Typography>
      </Box>
    );
  }

  // Auto-generate headers based on the keys of the first object in data
  const headers = Object.keys(data[0]);

  return (
    <TableContainer
      component={Paper}
      elevation={0}
      variant="outlined"
      sx={{ borderRadius: 2 }}
    >
      <Table size="small">
        <TableHead sx={{ backgroundColor: "#f9fafb" }}>
          <TableRow>
            {headers.map((header) => (
              <TableCell key={header} sx={{ textTransform: "capitalize" }}>
                <strong>{header.replace(/_/g, " ")}</strong>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row, index) => (
            <TableRow key={index} hover>
              {headers.map((header) => (
                <TableCell key={`${index}-${header}`}>{row[header]}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default DefaultTable;
