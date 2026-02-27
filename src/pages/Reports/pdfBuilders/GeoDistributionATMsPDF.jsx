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

const GeoDistributionATMsPDF = ({
  reportName,
  data,
  activeSession = { USERNAME: "Unknown User" },
}) => {
  const styles = StyleSheet.create({
    page: { backgroundColor: "#ffffff", padding: 25, fontSize: 8 },
    imageLogo: { alignSelf: "center", height: 75, width: 75, marginBottom: 10 },
    bankTitle: {
      fontSize: 20,
      fontWeight: "bold",
      textAlign: "center",
      marginBottom: 5,
    },
    subtitle: { textAlign: "center", marginBottom: 10, fontSize: 12 },
    title: {
      fontSize: 14,
      fontWeight: "bold",
      color: "red",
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

    // Rows
    tableHeaderRow: {
      flexDirection: "row",
      backgroundColor: "#8b7b52ff",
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

    // Columns
    colSNo: {
      width: "4%",
      borderRightWidth: 1,
      borderRightColor: "#bfbfbf",
      padding: 4,
      textAlign: "center",
      justifyContent: "center",
    },
    colArea: {
      width: "16%",
      borderRightWidth: 1,
      borderRightColor: "#bfbfbf",
      padding: 2,
      justifyContent: "center",
      fontSize: 8,
    },

    // Header Groups
    colGroup: {
      width: "26.66%",
      borderRightWidth: 1,
      borderRightColor: "#bfbfbf",
    },
    colGroupLast: { width: "26.66%" },
    colGroupTitle: {
      borderBottomWidth: 1,
      borderBottomColor: "#bfbfbf",
      padding: 4,
      textAlign: "center",
      fontWeight: "bold",
    },
    colSplit: { flexDirection: "row", height: "100%" },
    colSub: {
      width: "50%",
      borderRightWidth: 1,
      borderRightColor: "#bfbfbf",
      padding: 4,
      textAlign: "center",
      justifyContent: "center",
    },
    colSubLast: {
      width: "50%",
      padding: 4,
      textAlign: "center",
      justifyContent: "center",
    },

    // Data Cells
    colData: {
      width: "13.33%",
      borderRightWidth: 1,
      borderRightColor: "#bfbfbf",
      padding: 4,
      textAlign: "right",
      justifyContent: "center",
    },
    colDataLast: {
      width: "13.33%",
      padding: 4,
      textAlign: "right",
      justifyContent: "center",
    },

    // Text Styling
    headerColText: { fontSize: 7, fontWeight: "bold", textAlign: "center" },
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
          {reportName ||
            "CONSOLIDATED REPORT FOR GEOGRAPHICAL DISTRIBUTION OF ATMs TRANSACTIONS"}
        </Text>

        <View style={styles.headerInfo}>
          <Text>Generated On: {moment().format("DD-MMM-YYYY h:mm a")}</Text>
          <Text>Run By: {activeSession.USERNAME}</Text>
        </View>

        <View style={styles.table}>
          {/* Main Headers Row */}
          <View style={styles.tableHeaderRow}>
            <View style={styles.colSNo}>
              <Text style={styles.headerColText}>S/NO</Text>
            </View>
            <View style={styles.colArea}>
              <Text style={{ ...styles.headerColText, textAlign: "left" }}>
                GEOGRAPHICAL AREA
              </Text>
            </View>

            <View style={styles.colGroup}>
              <View style={styles.colGroupTitle}>
                <Text style={styles.headerColText}>
                  NUMBER of withdrawal {"\n"}Transactions
                </Text>
              </View>
              <View style={styles.colSplit}>
                <View style={styles.colSub}>
                  <Text style={styles.headerColText}>Card based</Text>
                </View>
                <View style={styles.colSubLast}>
                  <Text style={styles.headerColText}>Mobile based</Text>
                </View>
              </View>
            </View>

            <View style={styles.colGroup}>
              <View style={styles.colGroupTitle}>
                <Text style={styles.headerColText}>
                  VALUE of {"\n"}transactions
                </Text>
              </View>
              <View style={styles.colSplit}>
                <View style={styles.colSub}>
                  <Text style={styles.headerColText}>
                    Card {"\n"}based {"\n"}(Tzs)
                  </Text>
                </View>
                <View style={styles.colSubLast}>
                  <Text style={styles.headerColText}>
                    Mobile {"\n"}based {"\n"}(Tzs)
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.colGroupLast}>
              <View style={styles.colGroupTitle}>
                <Text style={styles.headerColText}>Deposit</Text>
              </View>
              <View style={styles.colSplit}>
                <View style={styles.colSub}>
                  <Text style={styles.headerColText}>
                    No of {"\n"}Transac {"\n"}tions
                  </Text>
                </View>
                <View style={styles.colSubLast}>
                  <Text style={styles.headerColText}>Value {"\n"}(Tzs)</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Letter Trackers */}
          <View style={styles.tableTierRow}>
            <View style={styles.colSNo}>
              <Text style={{ ...styles.headerColText, color: "red" }}>a</Text>
            </View>
            <View style={styles.colArea}>
              <Text style={styles.headerColText}>b</Text>
            </View>
            <View style={styles.colData}>
              <Text style={styles.headerColText}>c</Text>
            </View>
            <View style={styles.colData}>
              <Text style={styles.headerColText}>d</Text>
            </View>
            <View style={styles.colData}>
              <Text style={styles.headerColText}>e</Text>
            </View>
            <View style={styles.colData}>
              <Text style={styles.headerColText}>f</Text>
            </View>
            <View style={styles.colData}>
              <Text style={styles.headerColText}>g</Text>
            </View>
            <View style={styles.colDataLast}>
              <Text style={styles.headerColText}>h</Text>
            </View>
          </View>

          {/* Data List */}
          {data &&
            data.map((row, i) => {
              const isSongwe = row.area.toLowerCase() === "songwe";
              const isTotal = row.area.toLowerCase() === "total";

              return (
                <View
                  style={{
                    ...styles.tableRow,
                    backgroundColor: isTotal ? "#f9fafb" : "#fff",
                  }}
                  key={i}
                  wrap={false}
                >
                  <View style={styles.colSNo}>
                    <Text
                      style={
                        isSongwe
                          ? styles.redText
                          : isTotal
                            ? styles.boldText
                            : {}
                      }
                    >
                      {isTotal ? "" : isSongwe ? "24" : row.sNo}
                    </Text>
                  </View>

                  <View style={styles.colArea}>
                    <Text
                      style={
                        isSongwe
                          ? styles.redText
                          : isTotal
                            ? styles.boldText
                            : {}
                      }
                    >
                      {row.area}
                    </Text>
                  </View>

                  {/* Totals entire row prints Red in ATM report specifically */}
                  <View style={styles.colData}>
                    <Text style={isTotal ? styles.redText : {}}>
                      {row.withNumCard.toLocaleString()}
                    </Text>
                  </View>
                  <View style={styles.colData}>
                    <Text style={isTotal ? styles.redText : {}}>
                      {row.withNumMobile.toLocaleString()}
                    </Text>
                  </View>
                  <View style={styles.colData}>
                    <Text style={isTotal ? styles.redText : {}}>
                      {row.withValCard.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </Text>
                  </View>
                  <View style={styles.colData}>
                    <Text style={isTotal ? styles.redText : {}}>
                      {row.withValMobile.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </Text>
                  </View>
                  <View style={styles.colData}>
                    <Text style={isTotal ? styles.redText : {}}>
                      {row.depNum.toLocaleString()}
                    </Text>
                  </View>
                  <View style={styles.colDataLast}>
                    <Text style={isTotal ? styles.redText : {}}>
                      {row.depVal.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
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

export default GeoDistributionATMsPDF;
