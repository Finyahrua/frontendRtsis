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

const AgentsSubscribersPDF = ({
  reportName,
  data,
  activeSession = { USERNAME: "Unknown User" },
}) => {
  const styles = StyleSheet.create({
    page: { backgroundColor: "#ffffff", padding: 25, fontSize: 9 },
    imageLogo: { alignSelf: "center", height: 75, width: 75, marginBottom: 10 },
    bankTitle: {
      fontSize: 20,
      fontWeight: "bold",
      textAlign: "center",
      marginBottom: 5,
    },
    subtitle: { textAlign: "center", marginBottom: 10, fontSize: 12 },
    title: {
      fontSize: 15,
      fontWeight: "bold",
      color: "gold",
      textAlign: "center",
      textTransform: "uppercase",
      marginBottom: 15,
    },
    headerInfo: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 10,
      color: "#555",
      fontSize: 9,
    },
    table: {
      display: "flex",
      flexDirection: "column",
      width: "auto",
      borderStyle: "solid",
      borderWidth: 1,
      borderColor: "#bfbfbf",
    },
    tableHeaderRow: {
      flexDirection: "row",
      backgroundColor: "#f9fafb",
      borderBottomWidth: 1,
      borderBottomColor: "#bfbfbf",
      fontWeight: "bold",
    },
    tableTierRow: {
      flexDirection: "row",
      backgroundColor: "#fcebe6",
      borderBottomWidth: 1,
      borderBottomColor: "#bfbfbf",
    },
    tableRow: {
      flexDirection: "row",
      borderBottomWidth: 1,
      borderBottomColor: "#bfbfbf",
    },

    // Column Widths
    colSNo: {
      width: "5%",
      borderRightWidth: 1,
      borderRightColor: "#bfbfbf",
      padding: 4,
      textAlign: "center",
    },
    colNature: {
      width: "35%",
      borderRightWidth: 1,
      borderRightColor: "#bfbfbf",
      padding: 4,
    },
    colNum: {
      width: "8.5%",
      borderRightWidth: 1,
      borderRightColor: "#bfbfbf",
      padding: 4,
      textAlign: "right",
    },
    colNumLast: { width: "8.5%", padding: 4, textAlign: "right" },

    // Header alignments
    headerColText: { fontSize: 8, fontWeight: "bold", textAlign: "center" },

    // Highlight Text
    redText: { color: "red", fontWeight: "bold" },
    boldText: { fontWeight: "bold" },

    footer: {
      position: "absolute",
      bottom: 15,
      left: 25,
      right: 25,
      fontSize: 8,
      color: "#888",
      flexDirection: "row",
      justifyContent: "space-between",
    },
  });

  return (
    <Document>
      <Page size="A4" orientation="landscape" style={styles.page}>
        <Image style={styles.imageLogo} src={logo} />
        <Text style={styles.bankTitle}>BANK OF TANZANIA</Text>
        <Text style={styles.subtitle}>RTSIS</Text>
        <Text style={styles.title}>
          {reportName || "CONSOLIDATED REPORT FOR AGENTS AND SUBSCRIBERS"}
        </Text>

        <View style={styles.headerInfo}>
          <Text>Generated On: {moment().format("DD-MMM-YYYY h:mm a")}</Text>
          <Text>Run By: {activeSession.USERNAME}</Text>
        </View>

        <View style={styles.table}>
          {/* Tier 1 Headers */}
          <View style={styles.tableHeaderRow}>
            <View style={styles.colSNo}>
              <Text style={styles.headerColText}>S/No</Text>
            </View>
            <View style={styles.colNature}>
              <Text style={{ ...styles.headerColText, textAlign: "left" }}>
                Nature of Transaction
              </Text>
            </View>
            <View style={styles.colNum}>
              <Text style={styles.headerColText}>Total Number</Text>
            </View>
            <View style={styles.colNum}>
              <Text style={styles.headerColText}>M-Pesa Number</Text>
            </View>
            <View style={styles.colNum}>
              <Text style={styles.headerColText}>Airtel Number</Text>
            </View>
            <View style={styles.colNum}>
              <Text style={styles.headerColText}>Tigo Pesa Number</Text>
            </View>
            <View style={styles.colNum}>
              <Text style={styles.headerColText}>Halopesa Number</Text>
            </View>
            <View style={styles.colNum}>
              <Text style={styles.headerColText}>T-Pesa Number</Text>
            </View>
            <View style={styles.colNumLast}>
              <Text style={styles.headerColText}>AzamPesa Number</Text>
            </View>
          </View>

          {/* Tier 2 Headers (Letters) */}
          <View style={styles.tableTierRow}>
            <View style={styles.colSNo}>
              <Text style={styles.headerColText}>a</Text>
            </View>
            <View style={styles.colNature}>
              <Text style={styles.headerColText}>b</Text>
            </View>
            <View style={styles.colNum}>
              <Text style={styles.headerColText}>c</Text>
            </View>
            <View style={styles.colNum}>
              <Text style={styles.headerColText}>d</Text>
            </View>
            <View style={styles.colNum}>
              <Text style={styles.headerColText}>e</Text>
            </View>
            <View style={styles.colNum}>
              <Text style={styles.headerColText}>f</Text>
            </View>
            <View style={styles.colNum}>
              <Text style={styles.headerColText}>g</Text>
            </View>
            <View style={styles.colNum}>
              <Text style={styles.headerColText}>h</Text>
            </View>
            <View style={styles.colNumLast}>
              <Text style={styles.headerColText}>i</Text>
            </View>
          </View>

          {/* Data Rows */}
          {data &&
            data.map((row, i) => {
              const isTotal = row.nature === "TOTAL";
              const isLive = row.nature.includes("live in the system");

              return (
                <View
                  style={{
                    ...styles.tableRow,
                    backgroundColor: isTotal ? "#fcebe6" : "#fff",
                  }}
                  key={i}
                  wrap={false}
                >
                  <View style={styles.colSNo}>
                    <Text>{isTotal ? "" : row.sNo}</Text>
                  </View>
                  <View style={styles.colNature}>
                    {isLive ? (
                      <Text style={isTotal ? styles.redText : {}}>
                        {row.nature.replace(" (live in the system)", "")}
                        <Text style={styles.redText}>
                          {" "}
                          (live in the system)
                        </Text>
                      </Text>
                    ) : (
                      <Text style={isTotal ? styles.redText : {}}>
                        {row.nature}
                      </Text>
                    )}
                  </View>
                  <View style={styles.colNum}>
                    <Text style={isTotal ? styles.redText : {}}>
                      {row.total}
                    </Text>
                  </View>
                  <View style={styles.colNum}>
                    <Text style={isTotal ? styles.redText : {}}>
                      {row.mpesa}
                    </Text>
                  </View>
                  <View style={styles.colNum}>
                    <Text style={isTotal ? styles.redText : {}}>
                      {row.airtel}
                    </Text>
                  </View>
                  <View style={styles.colNum}>
                    <Text style={isTotal ? styles.redText : {}}>
                      {row.tigoPesa}
                    </Text>
                  </View>
                  <View style={styles.colNum}>
                    <Text style={isTotal ? styles.redText : {}}>
                      {row.halopesa}
                    </Text>
                  </View>
                  <View style={styles.colNum}>
                    <Text style={isTotal ? styles.redText : {}}>
                      {row.tPesa}
                    </Text>
                  </View>
                  <View style={styles.colNumLast}>
                    <Text style={isTotal ? styles.redText : {}}>
                      {row.azamPesa}
                    </Text>
                  </View>
                </View>
              );
            })}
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

export default AgentsSubscribersPDF;
