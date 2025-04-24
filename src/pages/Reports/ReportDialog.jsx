/* eslint-disable react-hooks/exhaustive-deps */
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import React, { useState } from "react";
import { validate } from "validate.js";
import ProcessingReportForm from "./ProcessingReportForm";

const ReportDialog = ({ open, handleClose, reportName }) => {
  const [errors, setErrors] = useState([]);
  const [formValues, setFormValues] = useState({});

  const validationSchema1 = {
    fromDate: {
      presence: {
        allowEmpty: false,
      },
    },
    toDate: {
      presence: {
        allowEmpty: false,
      },
    },
    site: {
      presence: {
        allowEmpty: false,
      },
    },
  };

  //* use effects

  //* methods
  const handleSubmit = () => {
    let _errors = null;

    //* validate
    switch (reportName.toLowerCase()) {
      case "site processing report":
        _errors = validate(formValues, validationSchema1);
        break;
      default:
        break;
    }
    if (_errors) {
      setErrors(_errors);
      return;
    } else {
      setErrors([]);
    }

    let _params = null;

    //* fetch report
    switch (reportName.toLowerCase()) {
      case "site processing report":
        // dispatch(fetchTransferToVaultReport(_params));
        break;
      default:
        break;
    }
  };

  //* builders
  const BuildDialogBody = () => {
    switch (reportName.toLowerCase()) {
      case "site processing report":
        return (
          <ProcessingReportForm
            formValues={formValues}
            setFormValues={setFormValues}
            errors={errors}
            variation="operator"
          />
        );
      default:
        return <>Unknown Report</>;
    }
  };

  return (
    <>
      <Dialog
        open={open}
        fullWidth
        maxWidth="xs"
        disableBackdropClick={true}
        disableEscapeKeyDown={true}
        onClose={() => {
          handleClose();
        }}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle style={{ fontWeight: "bold" }} id="alert-dialog-title">
          {reportName}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            {BuildDialogBody()}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            color="primary"
            id="btn-action-update"
            variant="contained"
            disabled={status === "loading"}
            onClick={handleSubmit}
          >
            {status === "loading" && (
              <CircularProgress
                color="primary"
                size={17}
                style={{ marginRight: "8px" }}
              />
            )}
            {status !== "loading" && (
              <RocketLaunchIcon
                fontSize="small"
                style={{ marginRight: "8px" }}
              />
            )}
            Run Report
          </Button>
          <Button
            id="btn-action-close"
            variant="contained"
            disabled={status === "loading"}
            onClick={(e) => {
              e.preventDefault();
              handleClose();
            }}
            color="secondary"
          >
            CLOSE
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ReportDialog;
