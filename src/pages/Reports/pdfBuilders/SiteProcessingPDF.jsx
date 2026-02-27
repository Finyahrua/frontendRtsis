import {
  Document,
  Image,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import React from "react";

import moment from "moment";
import { formatNumber } from "../../../utils/utils";
import logo from "../../../assets/images/logo.png";

const SiteProcessingPDF = ({ reportName, data, activeSession }) => {
  const Table = ({ children }) => (
    <View
      style={{
        marginTop: 8,
        marginBottom: 8,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {children}
    </View>
  );

  const TableRowNoLine = ({ children }) => (
    <View
      wrap={false}
      style={{
        display: "flex",
        flexDirection: "row",
        textAlign: "right",
      }}
    >
      {children}
    </View>
  );

  const TableHeader = ({ children }) => (
    <View
      style={{
        display: "flex",
        flexDirection: "row",
        textAlign: "center",
        color: "#222222",
        backgroundColor: "#e1e1e1",
      }}
      wrap={false}
    >
      {children}
    </View>
  );

  const TableCell = ({ children }) => (
    <View
      style={{
        flex: 1,
        padding: "5px 10px",
        fontSize: 10,
        textAlign: "left",
        border: "1px solid #f1f1f1",
      }}
    >
      <Text>{children}</Text>
    </View>
  );

  const TableCellNoBorder = ({ children }) => (
    <View
      style={{
        flex: 1,
        padding: "5px 10px",
        fontSize: 10,
        textAlign: "left",
        border: "1px solid #ffffff",
      }}
    >
      <Text>{children}</Text>
    </View>
  );

  const TableCellRightAlign = ({ children }) => (
    <View
      style={{
        flex: 1,
        padding: "5px 10px",
        fontSize: 10,
        textAlign: "right",
        border: "1px solid #f1f1f1",
      }}
    >
      <Text>{children}</Text>
    </View>
  );

  const TableCellCenterAlign = ({ children }) => (
    <View
      style={{
        flex: 1,
        padding: "5px 10px",
        fontSize: 10,
        textAlign: "center",
        border: "1px solid #f1f1f1",
      }}
    >
      <Text>{children}</Text>
    </View>
  );

  const TableCellNoBorderCenterAlign = ({ children }) => (
    <View
      style={{
        flex: 1,
        padding: "5px 10px",
        fontSize: 10,
        textAlign: "center",
        border: "1px solid #ffffff",
      }}
    >
      <Text>{children}</Text>
    </View>
  );

  const TableWhiteSpace = () => {
    return (
      <View
        style={{
          width: "100%",
          height: 20,
        }}
      ></View>
    );
  };

  const Label = ({ children }) => {
    return (
      <View
        style={{
          color: "#888",
        }}
      >
        {children}
      </View>
    );
  };

  const Bold = ({ children }) => {
    return (
      <View
        style={{
          fontWeight: "bold",
          color: "#006688",
        }}
      >
        {children}
      </View>
    );
  };

  const Red = ({ children }) => {
    return (
      <View
        style={{
          fontWeight: "bold",
          color: "#ff0000",
        }}
      >
        {children}
      </View>
    );
  };

  const Footer = () => {
    return (
      <View
        style={{
          color: "#999999",
          flex: 1,
          padding: "5px 10px",
          fontSize: 8,
          textAlign: "left",
          position: "absolute",
          left: "0",
          bottom: "0",
        }}
        fixed
      >
        <Text
          render={({ pageNumber, totalPages }) =>
            `Page ${pageNumber} of ${totalPages} | Run by ${data?.activeSession.USERNAME}`
          }
          fixed
        />
      </View>
    );
  };

  const styles = StyleSheet.create({
    page: {
      backgroundColor: "#ffffff",
    },
    section: {
      margin: 10,
      padding: 10,
      flexGrow: 1,
    },

    image: {
      height: 80,
      width: 150,
      marginVertical: 15,
      marginHorizontal: 100,
    },
    imageLogo: {
      alignSelf: "center",
      height: 75,
      width: 75,
      marginBottom: 10,
    },
    imageSignature: {
      alignSelf: "center",
      height: 50,
      width: 100,
    },
    cellBackground: {
      backgroundColor: "#dddddd",
    },
    subtitle: {
      textAlign: "center",
      marginBottom: 5,
      fontSize: 12,
    },

    padded: {
      padding: 20,
    },

    body: {
      paddingTop: 35,
      paddingBottom: 65,
      paddingHorizontal: 35,
    },
    title: {
      fontSize: 12,
      fontWeight: 800,
      textAlign: "center",
      textDecoration: "none",
      marginBottom: 10,
    },
    downloadLink: {
      textDecoration: "none",
      color: "unset",
    },
  });

  //methods
  const getBalanceStatus = () => {
    let _total = 0;
    for (let key in data?.data) {
      if (key !== "counterfeit") {
        for (let i = 0; i < (data?.data[key]?.auto || []).length; i++) {
          let _counter = data?.data[key]?.auto[i];
          _total += parseFloat(+_counter.number * +_counter.value);
        }
        for (let i = 0; i < (data?.data[key]?.manual || []).length; i++) {
          let _counter = data?.data[key]?.manual[i];
          _total += parseFloat(+_counter.number * +_counter.value);
        }
      }
    }
    if (parseFloat(data?.totalDeclaredDeposit) > _total) {
      return "SHORT";
    } else if (parseFloat(data?.totalDeclaredDeposit) < _total) {
      return "OVER";
    } else {
      return "BALANCED";
    }
  };

  const getBalance = () => {
    let _total = 0;
    for (let key in data?.data) {
      if (key !== "counterfeit") {
        for (let i = 0; i < (data?.data[key]?.auto || []).length; i++) {
          let _counter = data?.data[key]?.auto[i];
          _total += parseFloat(+_counter.number * +_counter.value);
        }
        for (let i = 0; i < (data?.data[key]?.manual || []).length; i++) {
          let _counter = data?.data[key]?.manual[i];
          _total += parseFloat(+_counter.number * +_counter.value);
        }
      }
    }
    return Math.abs(parseFloat(data?.totalDeclaredDeposit - _total));
  };

  return (
    <Document>
      <Page orientation="portrait" style={styles.padded}>
        <Image style={styles.imageLogo} src={logo} />
        <Text style={styles.title}>BANK OF TANZANIA</Text>
        <Text style={styles.subtitle}>
          {data?.site === "CONSOLIDATED"
            ? "BANK CONSOLIDATED REPORT"
            : "SUMMARY SITE PROCESSING REPORT"}
        </Text>

        <Table>
          <TableRowNoLine>
            <TableCell>
              <Label>Date Range </Label> : From <Bold>{data?.dateFrom}</Bold> To{" "}
              <Bold>{data?.dateTo}</Bold>{" "}
            </TableCell>
            <TableCellRightAlign>
              <Label>Run By </Label> :{" "}
              <Bold>{data?.activeSession.USERNAME}</Bold>
            </TableCellRightAlign>
          </TableRowNoLine>

          <TableRowNoLine>
            <TableCell></TableCell>
            <TableCellRightAlign>
              <Label>Run Date </Label> :{" "}
              <Bold>{moment().format("DD-MMM-YYYY")} </Bold>
              <Label>Time </Label>: <Bold>{moment().format("h:mm:ss a")}</Bold>
            </TableCellRightAlign>
          </TableRowNoLine>

          <TableRowNoLine>
            <TableCell>
              <Label>Site</Label> : {data?.site}
            </TableCell>
            <TableCellRightAlign>
              <Label>Total Declared Deposit</Label> : TZS{" "}
              {formatNumber(data?.totalDeclaredDeposit || "")}
            </TableCellRightAlign>
          </TableRowNoLine>

          <TableWhiteSpace></TableWhiteSpace>

          {Object.keys(data?.data).map((key) => {
            if (
              (data?.data[key]?.auto || []).length > 0 ||
              (data?.data[key]?.manual || []).length > 0
            ) {
              return (
                <>
                  <TableRowNoLine>
                    <TableCell>
                      <Bold>
                        {(() => {
                          if (key === "offlineDestruction") {
                            return "OFFLINE DESTRUCTION";
                          } else if (key === "reject") {
                            return "MANUAL INSPECTION";
                          } else if (key === "shredded") {
                            return "DESTROYED";
                          } else {
                            return key?.toUpperCase();
                          }
                        })()}
                      </Bold>
                    </TableCell>
                  </TableRowNoLine>
                  <TableHeader>
                    <TableCellCenterAlign>Denomination</TableCellCenterAlign>
                    <TableCellCenterAlign>Issue</TableCellCenterAlign>
                    <TableCellCenterAlign>
                      Number of Pieces
                    </TableCellCenterAlign>
                    <TableCellCenterAlign>Value</TableCellCenterAlign>
                  </TableHeader>

                  {/* Map auto array */}
                  {(data?.data[key]?.auto || []).length > 0 && (
                    <>
                      <TableRowNoLine>
                        <TableCell>{"[Auto]"}</TableCell>
                      </TableRowNoLine>
                      {data?.data[key]?.auto.map((counter) => (
                        <TableRowNoLine>
                          <TableCell>
                            {formatNumber(counter?.value || "")}
                          </TableCell>
                          <TableCellCenterAlign>
                            {counter?.issue}
                          </TableCellCenterAlign>
                          <TableCellCenterAlign>
                            {formatNumber(counter?.number || "")}
                          </TableCellCenterAlign>
                          <TableCellRightAlign>
                            {formatNumber(
                              (key === "counterfeit"
                                ? "0"
                                : counter?.number * counter?.value
                              )?.toString() || "",
                            )}
                          </TableCellRightAlign>
                        </TableRowNoLine>
                      ))}
                    </>
                  )}

                  {/* map manual array */}
                  {(data?.data[key]?.manual || []).length > 0 && (
                    <>
                      <TableRowNoLine>
                        <TableCell>{"[Manual Entry]"}</TableCell>
                      </TableRowNoLine>
                      {data?.data[key]?.manual.map((counter) => (
                        <TableRowNoLine>
                          <TableCell>
                            {formatNumber(counter?.value || "")}
                          </TableCell>
                          <TableCellCenterAlign>
                            {counter?.issue}
                          </TableCellCenterAlign>
                          <TableCellCenterAlign>
                            {formatNumber(counter?.number || "")}
                          </TableCellCenterAlign>
                          <TableCellRightAlign>
                            {formatNumber(
                              (key === "counterfeit"
                                ? "0"
                                : counter?.number * counter?.value
                              )?.toString() || "",
                            )}
                          </TableCellRightAlign>
                        </TableRowNoLine>
                      ))}
                    </>
                  )}

                  {/* Sub total */}
                  <TableRowNoLine>
                    <TableCellNoBorder></TableCellNoBorder>
                    <TableCellNoBorderCenterAlign>
                      Sub-Total
                    </TableCellNoBorderCenterAlign>
                    <TableCellCenterAlign>
                      {formatNumber(
                        (() => {
                          let _totalPieces = 0;
                          (data?.data[key]?.auto || []).forEach((c) => {
                            _totalPieces += parseInt(c?.number);
                          });
                          (data?.data[key]?.manual || []).forEach((c) => {
                            _totalPieces += parseInt(c?.number);
                          });
                          return _totalPieces;
                        })(),
                      )}
                    </TableCellCenterAlign>
                    <TableCellRightAlign>
                      {formatNumber(
                        (() => {
                          if (key === "counterfeit") return "0";

                          let _totalValue = 0;
                          (data?.data[key]?.auto || []).forEach((c) => {
                            _totalValue += c?.number * c?.value;
                          });
                          (data?.data[key]?.manual || []).forEach((c) => {
                            _totalValue += c?.number * c?.value;
                          });
                          return _totalValue;
                        })(),
                      )}
                    </TableCellRightAlign>
                  </TableRowNoLine>

                  <TableWhiteSpace></TableWhiteSpace>
                </>
              );
            } else return <></>;
          })}

          {/* Total */}
          <TableRowNoLine>
            <TableCellNoBorder></TableCellNoBorder>
            <TableCellNoBorder>
              <Bold>Total Processed</Bold>
            </TableCellNoBorder>
            <TableCellCenterAlign>
              {formatNumber(
                (() => {
                  let _totalPieces = 0;
                  for (let key in data?.data) {
                    if (key !== "offlineDestruction") {
                      for (
                        let i = 0;
                        i < (data?.data[key]?.auto || []).length;
                        i++
                      ) {
                        let _counter = data?.data[key]?.auto[i];
                        _totalPieces += parseInt(_counter.number);
                      }
                      for (
                        let i = 0;
                        i < (data?.data[key]?.manual || []).length;
                        i++
                      ) {
                        let _counter = data?.data[key]?.manual[i];
                        _totalPieces += parseInt(_counter.number);
                      }
                    }
                  }
                  return _totalPieces;
                })(),
              )}
            </TableCellCenterAlign>
            <TableCellRightAlign>
              {formatNumber(
                (() => {
                  let _total = 0;
                  for (let key in data?.data) {
                    if (key !== "counterfeit") {
                      for (
                        let i = 0;
                        i < (data?.data[key]?.auto || []).length;
                        i++
                      ) {
                        let _counter = data?.data[key]?.auto[i];
                        _total += parseFloat(_counter.number * _counter.value);
                      }
                      for (
                        let i = 0;
                        i < (data?.data[key]?.manual || []).length;
                        i++
                      ) {
                        let _counter = data?.data[key]?.manual[i];
                        _total += parseFloat(_counter.number * _counter.value);
                      }
                    }
                  }
                  return _total;
                })(),
              )}
            </TableCellRightAlign>
          </TableRowNoLine>

          <TableRowNoLine>
            <TableCellNoBorder></TableCellNoBorder>
            <TableCellNoBorder>
              <Bold>Total Declared Deposit</Bold>
            </TableCellNoBorder>
            <TableCellCenterAlign></TableCellCenterAlign>
            <TableCellRightAlign>
              {formatNumber(data?.totalDeclaredDeposit || "")}
            </TableCellRightAlign>
          </TableRowNoLine>

          {/* Out of Balance */}
          <TableRowNoLine>
            <TableCellNoBorder></TableCellNoBorder>
            <TableCellNoBorder>
              <Bold>Out of Balance</Bold>
            </TableCellNoBorder>
            <TableCellCenterAlign>
              {(() => {
                let _status = getBalanceStatus();
                if (_status === "BALANCED") {
                  return <>{_status}</>;
                } else {
                  return <Red>{_status}</Red>;
                }
              })()}
            </TableCellCenterAlign>
            <TableCellRightAlign>
              {formatNumber(getBalance())}
            </TableCellRightAlign>
          </TableRowNoLine>
        </Table>
        <Footer />
      </Page>
    </Document>
  );
};

export default SiteProcessingPDF;
