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

const flattenData = (nodes, depth = 0) => {
  let flattened = [];
  if (!nodes) return flattened;
  nodes.forEach((node) => {
    flattened.push({ ...node, _depth: depth });
    if (node.subItems && node.subItems.length > 0) {
      flattened = flattened.concat(flattenData(node.subItems, depth + 1));
    }
  });
  return flattened;
};

const IncomeStatementPDF = ({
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

    // Headers matching the specific HTML form requirements
    formHeader: { marginBottom: 15 },
    formHeaderText: { fontSize: 11, fontWeight: "bold", marginBottom: 6 },
    formHeaderSub: { fontSize: 10, marginBottom: 4 },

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

    // Columns
    colSNo: {
      width: "5%",
      borderRightWidth: 1,
      borderRightColor: "#bfbfbf",
      padding: 4,
      textAlign: "center",
      justifyContent: "center",
    },
    colParticulars: {
      width: "55%",
      borderRightWidth: 1,
      borderRightColor: "#bfbfbf",
      padding: 4,
      justifyContent: "center",
    },

    colData: {
      width: "20%",
      borderRightWidth: 1,
      borderRightColor: "#bfbfbf",
      padding: 4,
      textAlign: "right",
      justifyContent: "center",
    },
    colDataLast: {
      width: "20%",
      padding: 4,
      textAlign: "right",
      justifyContent: "center",
    },

    // Text Styling
    headerColText: { fontSize: 9, fontWeight: "bold", textAlign: "center" },
    boldText: { fontWeight: "bold" },
    italicText: { fontStyle: "italic", fontWeight: "bold" },
    indentedText: { paddingLeft: 15 },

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
      <Page size="A4" orientation="portrait" style={styles.page}>
        <Image style={styles.imageLogo} src={logo} />
        <Text style={styles.bankTitle}>BANK OF TANZANIA</Text>
        <Text style={styles.subtitle}>RTSIS</Text>

        <View style={styles.formHeader}>
          <Text
            style={{ ...styles.formHeaderText, textTransform: "uppercase" }}
          >
            INSTITUTION NAME :
          </Text>
          <Text style={styles.formHeaderText}>BANK CODE :</Text>
          <Text style={{ ...styles.formHeaderText, marginTop: 5 }}>
            STATEMENT OF INCOME AND EXPENSE FOR THE MONTH OF :
          </Text>
          <Text style={{ ...styles.formHeaderSub, marginTop: 5 }}>
            BOT FORM 16-2 to be submitted Monthly
          </Text>
          <Text
            style={{ ...styles.formHeaderSub, marginTop: 5, marginBottom: 5 }}
          >
            (Amount in reported as 0.00)
          </Text>
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeaderRow}>
            <View style={styles.colSNo}>
              <Text style={styles.headerColText}>Sno</Text>
            </View>
            <View style={styles.colParticulars}>
              <Text style={{ ...styles.headerColText, textAlign: "center" }}>
                Particular
              </Text>
            </View>
            <View style={styles.colData}>
              <Text style={styles.headerColText}>Monthly Amount</Text>
            </View>
            <View style={styles.colDataLast}>
              <Text style={styles.headerColText}>Year Todate Amount</Text>
            </View>
          </View>

          <View style={styles.tableTierRow}>
            <View style={styles.colSNo}>
              <Text style={styles.headerColText}>a</Text>
            </View>
            <View style={styles.colParticulars}>
              <Text style={{ ...styles.headerColText, textAlign: "center" }}>
                b
              </Text>
            </View>
            <View style={styles.colData}>
              <Text style={styles.headerColText}>c</Text>
            </View>
            <View style={styles.colDataLast}>
              <Text style={styles.headerColText}>d</Text>
            </View>
          </View>

          {data &&
            flattenData(data).map((row, i) => {
              const isTopLevel = row._depth === 0;
              const isUppercaseOnly =
                row.particular === row.particular?.toUpperCase() && !isTopLevel;
              const indent = row._depth * 15;

              const cellStyle = isTopLevel
                ? styles.italicText
                : isUppercaseOnly
                  ? styles.boldText
                  : {};

              return (
                <View style={styles.tableRow} key={i} wrap={false}>
                  <View style={styles.colSNo}>
                    <Text style={cellStyle}>{row.sNo}</Text>
                  </View>
                  <View style={styles.colParticulars}>
                    <Text style={{ ...cellStyle, paddingLeft: indent }}>
                      {row.particular || row.particulars}
                    </Text>
                  </View>
                  <View style={styles.colData}>
                    <Text style={cellStyle}>
                      {row.monthlyAmount?.toLocaleString(undefined, {
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 2,
                      }) || "0"}
                    </Text>
                  </View>
                  <View style={styles.colDataLast}>
                    <Text style={cellStyle}>
                      {row.yearToDate?.toLocaleString(undefined, {
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 2,
                      }) || "0"}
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
          <Text>Generated by: {activeSession.USERNAME}</Text>
        </View>
      </Page>
    </Document>
  );
};

export default IncomeStatementPDF;
