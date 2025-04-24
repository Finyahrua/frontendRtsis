import CloseIcon from "@mui/icons-material/Close";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  Divider,
} from "@mui/material";
import { PDFViewer } from "@react-pdf/renderer";
import React from "react";
import SiteProcessingPDF from "./pdfBuilders/SiteProcessingPDF";

const ReportViewDialog = ({ open, handleClose, reportName, data }) => {
  //builders
  const BuildPDF = () => {
    switch (reportName?.toLowerCase()) {
      case "site processing report":
        return <SiteProcessingPDF reportName={reportName} data={data} />;

      default:
        return <></>;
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
