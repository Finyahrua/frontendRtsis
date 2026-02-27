/* eslint-disable react-hooks/exhaustive-deps */
import {
  Autocomplete,
  Checkbox,
  CircularProgress,
  Grid,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { showSnackbar } from "../../app/slices/commonSlice";

const ProcessingReportForm = ({
  formValues,
  setFormValues,
  errors,
  variation = "",
}) => {
  const dispatch = useDispatch();
  const {
    list: listUsers,
    status: statusUsers,
    error: errorUsers,
  } = useSelector(({ users }) => users.get);
  const { activeSession } = useSelector(({ auth }) => auth);
  const [isSiteLocked, setIsSiteLocked] = useState(true);

  useEffect(() => {
    setFormValues((prev) => ({
      ...prev,
      fromDate: new Date().toISOString().slice(0, 10),
      toDate: new Date().toISOString().slice(0, 10),
    }));
  }, []);

  useEffect(() => {
    if (errorUsers) {
      dispatch(
        showSnackbar({
          open: true,
          message: errorUsers.message || "An error occurred",
          timeout: 3000,
          type: "error",
        }),
      );
    }
  }, [errorUsers]);

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setFormValues((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <>
      {statusUsers === "idle" && !errorUsers && (
        <Grid container>
          {variation !== "machine" && (
            <Grid item xs={12} className="padded-grid-item">
              <Autocomplete
                id="site"
                fullWidth
                disabled={isSiteLocked}
                options={[{ BRANCHID: "000", BRANCH_SHORT: "ALL SITES" }]}
                getOptionLabel={(option) => option.BRANCH_SHORT}
                value={
                  [{ BRANCHID: "000", BRANCH_SHORT: "ALL SITES" }].find(
                    (b) => b.BRANCHID === formValues?.site,
                  ) || null
                }
                onChange={(e, value) => {
                  handleChange({
                    target: { name: "site", value: value?.BRANCHID },
                  });
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    required
                    name="site"
                    fullWidth
                    label="Site"
                    variant="outlined"
                    error={!!errors.site}
                    helperText={errors.site?.[0] || null}
                  />
                )}
              />
            </Grid>
          )}

          {variation === "machine" && (
            <Grid item xs={12} className="padded-grid-item">
              <Autocomplete
                id="machine"
                fullWidth
                options={[]}
                getOptionLabel={(option) =>
                  `${option?.PROCESSOR_SNR} - ${option?.PROCESSOR_TYPE}`
                }
                value={null}
                onChange={(e, value) => {
                  handleChange({
                    target: { name: "machine", value: value?.PROCESSOR_SNR },
                  });
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    required
                    name="machine"
                    fullWidth
                    label="Machine"
                    variant="outlined"
                    error={!!errors.machine}
                    helperText={errors.machine?.[0] || null}
                  />
                )}
              />
            </Grid>
          )}

          <Grid item xs={6} className="padded-grid-item">
            <TextField
              required
              type="date"
              name="fromDate"
              value={formValues?.fromDate}
              fullWidth
              onChange={handleChange}
              label="From Date"
              variant="outlined"
              error={!!errors.fromDate}
              helperText={errors.fromDate?.[0] || null}
              InputProps={{
                inputProps: { max: new Date().toISOString().slice(0, 10) },
              }}
            />
          </Grid>

          <Grid item xs={6} className="padded-grid-item">
            <TextField
              required
              type="date"
              name="toDate"
              value={formValues?.toDate}
              fullWidth
              onChange={handleChange}
              label="To Date"
              variant="outlined"
              error={!!errors.toDate}
              helperText={errors.toDate?.[0] || null}
              InputProps={{ inputProps: { min: formValues?.fromDate } }}
            />
          </Grid>

          {variation === "machine" && (
            <Grid item xs={12} className="padded-grid-item">
              <div className="flex-row align-items-center">
                <Checkbox
                  size="small"
                  name="withBatchFilesList"
                  checked={formValues?.withBatchFilesList || false}
                  onChange={handleChange}
                />
                <span
                  style={{
                    fontSize: "0.8rem",
                    color: "#333",
                    marginLeft: "10px",
                  }}
                >
                  With batch files list
                </span>
              </div>
            </Grid>
          )}
        </Grid>
      )}

      {statusUsers === "loading" && (
        <div className="flex-row align-items-center justify-content-center">
          <CircularProgress
            color="primary"
            size={17}
            style={{ marginRight: "8px" }}
          />
        </div>
      )}
    </>
  );
};

export default ProcessingReportForm;
