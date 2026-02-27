import React from "react";
import {
  Document,
  Page,
  StyleSheet,
  Text,
  View,
  Image,
} from "@react-pdf/renderer";
import moment from "moment";
import logo from "../../../assets/images/logo.png";

const DefaultPDF = ({
  reportName,
  data,
  activeSession = { USERNAME: "Unknown User" },
}) => {
  const styles = StyleSheet.create({
    page: { backgroundColor: "#ffffff", padding: 30, fontSize: 10 },
    imageLogo: { alignSelf: "center", height: 75, width: 75, marginBottom: 10 },
    bankTitle: {
      fontSize: 20,
      fontWeight: "bold",
      textAlign: "center",
      marginBottom: 5,
    },
    subtitle: { textAlign: "center", marginBottom: 10, fontSize: 12 },
    title: {
      fontSize: 16,
      fontWeight: "bold",
      textAlign: "center",
      textTransform: "uppercase",
      marginBottom: 20,
    },
    headerInfo: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 15,
      color: "#555",
    },
    table: {
      display: "flex",
      flexDirection: "column",
      width: "auto",
      borderStyle: "solid",
      borderWidth: 1,
      borderColor: "#bfbfbf",
    },
    tableRow: {
      flexDirection: "row",
      borderBottomWidth: 1,
      borderBottomColor: "#bfbfbf",
    },
    tableHeaderRow: {
      flexDirection: "row",
      backgroundColor: "#f0f0f0",
      borderBottomWidth: 1,
      borderBottomColor: "#bfbfbf",
      fontWeight: "bold",
    },
    tableCol: {
      flex: 1,
      borderRightWidth: 1,
      borderRightColor: "#bfbfbf",
      padding: 5,
    },
    tableColLast: { flex: 1, padding: 5 },
    cellText: { fontSize: 9 },
    footer: {
      position: "absolute",
      bottom: 20,
      left: 30,
      right: 30,
      fontSize: 8,
      color: "#888",
      flexDirection: "row",
      justifyContent: "space-between",
    },
  });

  if (!data || data.length === 0) {
    return (
      <Document>
        <Page style={styles.page}>
          <Text style={styles.title}>{reportName}</Text>
          <Text>No data available.</Text>
        </Page>
      </Document>
    );
  }

  const headers = Object.keys(data[0]);

  return (
    <Document>
      <Page size="A4" orientation="landscape" style={styles.page}>
        <Image style={styles.imageLogo} src={logo} />
        <Text style={styles.bankTitle}>BANK OF TANZANIA</Text>
        <Text style={styles.subtitle}>RTSIS</Text>
        <Text style={styles.title}>{reportName || "Report"}</Text>

        <View style={styles.headerInfo}>
          <Text>Generated On: {moment().format("DD-MMM-YYYY h:mm a")}</Text>
          <Text>Run By: {activeSession.USERNAME}</Text>
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeaderRow}>
            {headers.map((header, index) => (
              <View
                style={
                  index === headers.length - 1
                    ? styles.tableColLast
                    : styles.tableCol
                }
                key={header}
              >
                <Text style={styles.cellText}>
                  {header.replace(/_/g, " ").toUpperCase()}
                </Text>
              </View>
            ))}
          </View>

          {data.map((row, rowIndex) => (
            <View style={styles.tableRow} key={rowIndex}>
              {headers.map((header, colIndex) => (
                <View
                  style={
                    colIndex === headers.length - 1
                      ? styles.tableColLast
                      : styles.tableCol
                  }
                  key={`${rowIndex}-${colIndex}`}
                >
                  <Text style={styles.cellText}>{row[header]}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>

        <View style={styles.footer} fixed>
          <Text
            render={({ pageNumber, totalPages }) =>
              `Page ${pageNumber} of ${totalPages}`
            }
          />
          <Text>CONFIDENTIAL</Text>
        </View>
      </Page>
    </Document>
  );
};

export default DefaultPDF;
