import React from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  Divider,
} from "@mui/material";
import { PDFViewer } from "@react-pdf/renderer";
import CloseIcon from "@mui/icons-material/Close";
import { useSelector } from "react-redux";

import SiteProcessingPDF from "./pdfBuilders/SiteProcessingPDF";
import AgentsSubscribersPDF from "./pdfBuilders/AgentsSubscribersPDF";
import GeoDistributionPOSsPDF from "./pdfBuilders/GeoDistributionPOSsPDF";
import GeoDistributionATMsPDF from "./pdfBuilders/GeoDistributionATMsPDF";
import IncomeStatementPDF from "./pdfBuilders/IncomeStatementPDF";
import BalanceSheetPDF from "./pdfBuilders/BalanceSheetPDF";
import DefaultPDF from "./pdfBuilders/DefaultPDF";

const ReportViewDialog = ({ open, handleClose, reportName, data }) => {
  const activeSession = useSelector(
    (state) => state.auth?.activeSession || { USERNAME: "Unknown User" },
  );

  //builders
  const BuildPDF = () => {
    switch (reportName?.toLowerCase()) {
      case "site processing report":
        return (
          <SiteProcessingPDF
            reportName={reportName}
            data={data}
            activeSession={activeSession}
          />
        );
      case "agents and subscribers":
        return (
          <AgentsSubscribersPDF
            reportName={reportName}
            data={data}
            activeSession={activeSession}
          />
        );
      case "geographical distribution of poss":
        return (
          <GeoDistributionPOSsPDF
            reportName={reportName}
            data={data}
            activeSession={activeSession}
          />
        );
      case "geographical distribution of atms":
        return (
          <GeoDistributionATMsPDF
            reportName={reportName}
            data={data}
            activeSession={activeSession}
          />
        );
      case "statement of income and expense":
        return (
          <IncomeStatementPDF
            reportName={reportName}
            data={data}
            activeSession={activeSession}
          />
        );
      case "balance sheet":
        return (
          <BalanceSheetPDF
            reportName={reportName}
            data={data}
            activeSession={activeSession}
          />
        );
      default:
        return (
          <DefaultPDF
            reportName={reportName}
            data={data}
            activeSession={activeSession}
          />
        );
    }
  };
  return (
    <Dialog
      fullWidth={true}
      maxWidth={"xl"}
      open={open}
      aria-labelledby="responsive-dialog-title"
    >
      <DialogContent>
        <DialogContentText style={{ height: "calc( 100vh - 100px )" }}>
          <PDFViewer width="100%" height="100%" showToolbar={true}>
            <BuildPDF />
          </PDFViewer>
        </DialogContentText>
        <Divider />
      </DialogContent>
      <DialogActions>
        <Button
          id="btn-close"
          variant="contained"
          onClick={() => {
            handleClose();
          }}
          color="secondary"
          size="small"
        >
          <CloseIcon fontSize="small" className="app-button-icon" />
          CLOSE
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ReportViewDialog;
