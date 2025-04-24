/* eslint-disable react-hooks/exhaustive-deps */
import {
  Autocomplete,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Grid,
  MenuItem,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import validate from "validate.js";
import { fetchInstitutions, showSnackbar } from "../../app/slices/commonSlice";
import { fetchRoles } from "../../app/slices/roleSlice";
import {
  addNewUser,
  resetStateUsers,
  updateUser,
} from "../../app/slices/userSlice";
import ErrorContainer from "../../components/errorContainer/errorContainer";
import LoadingContainer from "../../components/loadingContainer/loadingContainer";
import { getObjectDifference, hasAccess } from "../../utils/utils";

const UpdateUserDialog = ({ open, handleClose, selectedUser }) => {
  const {
    list: roles,
    status: statusRoles,
    error: errorRoles,
  } = useSelector(({ roles }) => roles.get);

  const { list: institutions } = useSelector(
    ({ common }) => common.institutions
  );

  const {
    put: { data: dataPutUser, status: statusPutUser, error: errorPutUser },
    post: { data: dataPostUser, status: statusPostUser, error: errorPostUser },
  } = useSelector(({ users }) => users);

  const dispatch = useDispatch();
  const [isReadOnly] = useState(
    hasAccess({ type: "name", resource: "EDIT USERS" }) ? false : true
  );
  const [shouldRefresh, setShouldRefresh] = useState(false);
  const [formValues, setFormValues] = useState({
    firstName: selectedUser?.FIRST_NAME,
    middleName: selectedUser?.MIDDLE_NAME,
    lastName: selectedUser?.LAST_NAME,
    email: selectedUser?.EMAIL,
    phoneNumber: selectedUser?.PHONE_NUMBER,
    institution: selectedUser?.INSTITUTION_ID,
    role: selectedUser?.ROLE_ID,
    status: selectedUser?.STATUS,
    department: selectedUser?.DEPARTMENT,
    division: selectedUser?.DIVISION,
  });
  const [errors, setErrors] = useState([]);
  const [timesChanged, setTimesChanged] = useState(0);
  const statuses = [
    {
      value: "A",
      label: "Active",
    },
    {
      value: "I",
      label: "Inactive",
    },
    {
      value: "D",
      label: "Disabled",
    },
  ];

  const validateSchema = {
    firstName: {
      presence: { allowEmpty: false },
    },
    middleName: {
      presence: { allowEmpty: false },
    },
    lastName: {
      presence: { allowEmpty: false },
    },
    role: {
      presence: { allowEmpty: false },
    },
    email: {
      presence: { allowEmpty: false },
      email: true,
    },
    institution: {
      presence: { allowEmpty: false },
    },
    phoneNumber: {
      presence: { allowEmpty: false },
      length: { is: 10 },
    },
  };

  //use effects
  useEffect(() => {
    loadResources();
    return () => {
      dispatch(resetStateUsers());
    };
  }, []);

  useEffect(() => {
    if (dataPutUser || dataPostUser) {
      dispatch(
        showSnackbar({
          open: true,
          type: "success",
          message: `User ${
            dataPutUser ? "updated" : "registered"
          } successfully.`,
          timeout: null,
        })
      );
      setShouldRefresh(true);
      dispatch(resetStateUsers());
      handleClose();
    }
  }, [dataPutUser, dataPostUser]);

  useEffect(() => {
    if (errorPutUser || errorPostUser) {
      dispatch(
        showSnackbar({
          open: true,
          type: "error",
          message:
            errorPutUser?.message ||
            errorPostUser?.message ||
            "An error occurred",
        })
      );
    }
  }, [errorPutUser, errorPostUser]);

  //methods
  const loadResources = () => {
    dispatch(fetchRoles());
    dispatch(fetchInstitutions());
  };

  const handleChange = (e) => {
    let inputValue;
    let inputName = e?.target?.name;

    if (e.target.type === "checkbox") {
      inputValue = e.target.checked;
    } else {
      inputValue = e?.target?.value;
    }

    if (inputName === "phoneNumber") {
      const re = /^[0-9,]*$/;
      if (re.test(inputValue) || inputValue === "") {
        setFormValues({ ...formValues, [inputName]: inputValue });
      } else {
        return;
      }
    } else {
      setFormValues({ ...formValues, [inputName]: inputValue });
    }

    setTimesChanged(timesChanged + 1);
  };

  const handleSubmit = async (e) => {
    if (selectedUser?.STATUS === "D") {
      dispatch(
        showSnackbar({
          open: true,
          message: "User is disabled. Update is not allowed",
          timeout: 3000,
          type: "error",
        })
      );
      return;
    } else {
      if (timesChanged <= 0) {
        dispatch(
          showSnackbar({
            open: true,
            message: "No changes to submit",
            timeout: 3000,
            type: "info",
          })
        );
      } else {
        e?.preventDefault();

        let _errors = validate(formValues, validateSchema);

        if (_errors) {
          setErrors(_errors);
        } else {
          setErrors([]);

          let _uploadPayload = {};

          _uploadPayload = {
            EMAIL: formValues?.email,
            ROLE_ID: formValues?.role,
            FIRST_NAME: formValues?.firstName,
            MIDDLE_NAME: formValues?.middleName,
            LAST_NAME: formValues?.lastName,
            PHONE_NUMBER: formValues?.phoneNumber,
            INSTITUTION_ID: formValues?.institution,
            STATUS: formValues?.status,
            DEPARTMENT: formValues?.department,
            DIVISION: formValues?.division,
          };

          if (selectedUser) {
            let payloadToUpdate = await getObjectDifference(
              selectedUser,
              _uploadPayload
            );

            dispatch(
              updateUser({
                id: selectedUser?.USER_ID,
                payload: payloadToUpdate,
              })
            );
          } else {
            dispatch(addNewUser(_uploadPayload));
          }
        }
      }
    }
  };

  //* builders
  return (
    <div>
      <Dialog
        open={open}
        fullWidth
        maxWidth="md"
        disableBackdropClick={true}
        disableEscapeKeyDown={true}
        onClose={() => {
          handleClose(shouldRefresh);
        }}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle style={{ fontWeight: "bold" }} id="alert-dialog-title">
          {selectedUser ? "Update" : "Register"} User
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            {statusRoles === "loading" && (
              <LoadingContainer
                hasBackground={false}
                message="Loading..."
                id="loading-register-user"
              />
            )}

            {errorRoles !== null && (
              <ErrorContainer
                message="An error occurred!"
                id="error-container-register-user"
                hasBackground={false}
                onReload={() => {
                  loadResources();
                }}
              />
            )}

            {statusRoles === "idle" && (roles || [])?.length > 0 && (
              <Grid container>
                <Grid item md={4} sm={12} xs={12} className="padded-grid-item">
                  <TextField
                    key={"input-first-name"}
                    required
                    margin="dense"
                    fullWidth
                    disabled={isReadOnly}
                    variant="outlined"
                    error={errors["firstName"] ? true : false}
                    helperText={
                      errors["firstName"] ? errors.firstName[0] : null
                    }
                    name="firstName"
                    id="first-name"
                    label="First Name"
                    autoComplete="new-password"
                    onChange={handleChange}
                    value={formValues?.firstName?.toUpperCase() || ""}
                  />
                </Grid>
                <Grid item md={4} sm={12} xs={12} className="padded-grid-item">
                  <TextField
                    key={"input-middle-name"}
                    required
                    fullWidth
                    margin="dense"
                    disabled={isReadOnly}
                    variant="outlined"
                    autoComplete="new-password"
                    error={errors["middleName"] ? true : false}
                    helperText={
                      errors["middleName"] ? errors.middleName[0] : null
                    }
                    name="middleName"
                    id="middle-name"
                    label="Middle Name"
                    onChange={handleChange}
                    value={formValues?.middleName?.toUpperCase() || ""}
                  />
                </Grid>
                <Grid item md={4} sm={12} xs={12} className="padded-grid-item">
                  <TextField
                    key={"input-last-name"}
                    required
                    fullWidth
                    margin="dense"
                    disabled={isReadOnly}
                    autoComplete="new-password"
                    variant="outlined"
                    error={errors["lastName"] ? true : false}
                    helperText={errors["lastName"] ? errors.lastName[0] : null}
                    name="lastName"
                    id="last-name"
                    label="Last Name"
                    onChange={handleChange}
                    value={formValues?.lastName?.toUpperCase() || ""}
                  />
                </Grid>

                <Grid item md={4} sm={12} xs={12} className="padded-grid-item">
                  <TextField
                    key={"input-email"}
                    required
                    fullWidth
                    autoComplete="new-password"
                    variant="outlined"
                    error={errors["email"] ? true : false}
                    helperText={errors["email"] ? errors.email[0] : null}
                    name="email"
                    id="user-name"
                    label="Official Email Address"
                    InputProps={{
                      placeholder: "jadoe@bot.go.tz",
                    }}
                    onChange={handleChange}
                    value={formValues?.email?.trim()?.toLowerCase() || ""}
                  />
                </Grid>

                <Grid item md={4} sm={12} xs={12} className="padded-grid-item">
                  <Autocomplete
                    id="role"
                    fullWidth
                    disabled={isReadOnly}
                    onChange={(e, value) => {
                      if (value) e.preventDefault();
                      handleChange({
                        target: { name: "role", value: value?.ROLE_ID },
                      });
                    }}
                    options={roles}
                    getOptionLabel={(option) => option.ROLE_NAME}
                    multiple={false}
                    value={
                      roles?.find((r) => r.ROLE_ID === formValues?.role) || null
                    }
                    renderInput={(params) => (
                      <TextField
                        required
                        name="role"
                        autoComplete="new-password"
                        fullWidth
                        error={errors["role"] ? true : false}
                        helperText={errors["role"] ? errors["role"][0] : null}
                        {...params}
                        label="Role"
                        variant="outlined"
                      />
                    )}
                  />
                </Grid>

                <Grid item md={4} sm={12} xs={12} className="padded-grid-item">
                  <TextField
                    key={"input-mobile-phone"}
                    disabled={isReadOnly}
                    required
                    fullWidth
                    autoComplete="new-password"
                    variant="outlined"
                    error={errors["phoneNumber"] ? true : false}
                    helperText={
                      errors["phoneNumber"] ? errors.phoneNumber[0] : null
                    }
                    name="phoneNumber"
                    id="mobile-phone"
                    label="Mobile Number"
                    InputProps={{
                      placeholder: "07XXXXXXXX",
                      inputProps: {
                        maxLength: 10,
                      },
                    }}
                    onChange={handleChange}
                    value={formValues?.phoneNumber || ""}
                  />
                </Grid>

                <Grid item md={4} sm={12} xs={12} className="padded-grid-item">
                  <Autocomplete
                    id="institution"
                    fullWidth
                    disabled={isReadOnly}
                    onChange={(e, value) => {
                      handleChange({
                        target: {
                          name: "institution",
                          value: value?.id || null,
                        },
                      });
                    }}
                    options={institutions}
                    getOptionLabel={(option) => option.FspName || ""}
                    multiple={false}
                    value={
                      institutions?.find(
                        (r) => r.id === formValues?.institution
                      ) || null
                    }
                    renderInput={(params) => (
                      <TextField
                        required
                        name="institution"
                        autoComplete="new-password"
                        fullWidth
                        error={Boolean(errors["institution"])}
                        helperText={
                          errors["institution"]
                            ? errors["institution"][0]
                            : null
                        }
                        {...params}
                        label="Institution Name"
                        variant="outlined"
                      />
                    )}
                  />
                </Grid>

                <Grid item md={4} sm={12} xs={12} className="padded-grid-item">
                  <TextField
                    key={"input-department"}
                    disabled={isReadOnly}
                    required
                    fullWidth
                    autoComplete="new-password"
                    variant="outlined"
                    error={errors["department"] ? true : false}
                    helperText={
                      errors["department"] ? errors.department[0] : null
                    }
                    name="department"
                    id="department"
                    label="Department"
                    onChange={handleChange}
                    value={formValues?.department || ""}
                  />
                </Grid>

                <Grid item md={4} sm={12} xs={12} className="padded-grid-item">
                  <TextField
                    key={"input-division"}
                    disabled={isReadOnly}
                    required
                    fullWidth
                    autoComplete="new-password"
                    variant="outlined"
                    error={errors["division"] ? true : false}
                    helperText={errors["division"] ? errors.division[0] : null}
                    name="division"
                    id="division-input"
                    label="Division"
                    onChange={handleChange}
                    value={formValues?.division || ""}
                  />
                </Grid>

                {selectedUser && (
                  <Grid
                    item
                    md={4}
                    sm={12}
                    xs={12}
                    className="padded-grid-item"
                  >
                    <TextField
                      key={"status"}
                      disabled={isReadOnly}
                      required
                      name="status"
                      select
                      label="User Status"
                      id="user-status"
                      fullWidth
                      variant="outlined"
                      value={formValues.status || ""}
                      onChange={handleChange}
                    >
                      {statuses.map((option) => {
                        return (
                          <MenuItem key={option.value} value={option.value}>
                            {option.label}
                          </MenuItem>
                        );
                      })}
                    </TextField>
                  </Grid>
                )}
              </Grid>
            )}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          {!isReadOnly && shouldRefresh === false && (
            <Button
              color="primary"
              id="btn-action"
              variant="contained"
              disabled={(statusPutUser || statusPostUser) === "loading"}
              onClick={handleSubmit}
            >
              {(statusPutUser || statusPostUser) === "loading" && (
                <CircularProgress
                  color="primary"
                  size={17}
                  style={{ marginRight: "8px" }}
                />
              )}
              {selectedUser ? "Update" : "Register"}
            </Button>
          )}

          <Button
            id="btn-action-close"
            variant="contained"
            disabled={(statusPutUser || statusPostUser) === "loading"}
            onClick={(e) => {
              e.preventDefault();
              handleClose(shouldRefresh);
            }}
            color="secondary"
          >
            CLOSE
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default UpdateUserDialog;
