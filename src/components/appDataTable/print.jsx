import React from "react";
import { useLocation } from "react-router-dom";
import moment from "moment";
import logo from "../../assets/images/logo.svg";

import { useSelector } from "react-redux";

const Print = () => {
  console.log("print function")
  const location = useLocation();

  const columns = location.state ? location.state.columns ?? [] : [];
  const data = location.state ? location.state.data ?? [] : [];

  const { activeSession } = useSelector(({ auth }) => auth);

  const BuildHeader = () => {
    return (
      <thead>
        <tr key="tr-header">
          <th key={`th-col-sn`}>S/N</th>
          {columns.map((column, index) => (
            <th
              key={`th-col-${index}`}
              className={
                "text-align-" +
                (Object.prototype.hasOwnProperty.call(column, "options")
                  ? column.options.align ?? "left"
                  : "left")
              }
            >
              {column.label ?? ""}
            </th>
          ))}
        </tr>
      </thead>
    );
  };

  const BuildBody = () => {
    return (
      <>
        {data.map((item, index) => (
          <>
            <tr key={`tr-item-${index}`}>
              <td key={`td-row-${index}-col-sn`}>{index + 1}</td>
              {columns.map((col, _index) => (
                <td
                  key={`td-row-${index}-col-${_index}`}
                  style={{ textAlign: col?.options?.align || "left" }}
                >
                  {item[col.name] ?? ""}
                </td>
              ))}
            </tr>
          </>
        ))}
      </>
    );
  };

  const BuildFooter = () => {
    return (
      <div className="print-footer">
        Run by: {activeSession?.USERNAME} on{" "}
        {moment().format("DD-MMM-YYYY, h:mm:ss a")}
      </div>
    );
  };

  return (
    <div className="print-table">
      <div className="flex-row align-items-center justify-content-center text-align-center">
        <img
          style={{ height: "80px", margin: "8px 0" }}
          src={logo}
          alt="Bank of Tanzania"
          title="BOT"
        />
      </div>
      <div
        className="flex-row align-items-center justify-content-center text-align-center"
        style={{ fontSize: "1.1rem", color: "#222", fontWeight: "bold" }}
      >
        BANK OF TANZANIA
      </div>
      <div className="print-info-container">
        <div className="info-left">
          <div>
            {location?.state?.dateFrom && location?.state?.dateTo && (
              <span>
                Dates Range: From <u>{location?.state?.dateFrom}</u> to{" "}
                <u>{location?.state?.dateTo}</u>
              </span>
            )}
          </div>
        </div>
        <div className="info-right">
          <div>
            Run By : <span>{activeSession?.USERNAME}</span>
          </div>
          <div>
            Date : <u>{moment().format("DD-MMM-YYYY")}</u> Time :{" "}
            <u>{moment().format("h:mm:ss a")}</u>
          </div>
        </div>
      </div>
      <div id="print-report-heading">
        {location.state ? location.state.title : ""}
      </div>
      <table id="app-data-print-table">
        <BuildHeader />
        <BuildBody />
      </table>
      <BuildFooter />
    </div>
  );
};

export default Print;
