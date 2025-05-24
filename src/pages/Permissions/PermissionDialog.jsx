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
    TextField,
  } from "@mui/material";
  import { useEffect, useState } from "react";
  import { useDispatch, useSelector } from "react-redux";
  import validate from "validate.js";
  import { showSnackbar } from "../../app/slices/commonSlice";

  import {
    addNewPermission,
    fetchPermissions,
    resetStatePermissions,
    updatePermission,
  } from "../../app/slices/permissionSlice";

  import ErrorContainer from "../../components/errorContainer/errorContainer";
  import LoadingContainer from "../../components/loadingContainer/loadingContainer";
  import { getObjectDifference, hasAccess } from "../../utils/utils";
  
  const UpdatePermissionDialog = ({ open, handleClose, selectedPermission }) => {
    const {
      list: permissions,
      status: statusPermissions,
      error: errorPermissions,
    } = useSelector(({ permissions }) => permissions.get);
  
    const {
      put: { data: dataPutPermission, status: statusPutPermission, error: errorPutPermission },
      post: { data: dataPostPermission, status: statusPostPermission, error: errorPostPermission },
    } = useSelector(({ permissions }) => permissions);
  
    const dispatch = useDispatch();
    const [isReadOnly] = useState(
      hasAccess({ type: "name", resource: "EDIT PERMISSIONS" }) ? false : true
    );
    const [shouldRefresh, setShouldRefresh] = useState(false);
    const [formValues, setFormValues] = useState({
      name: selectedPermission?.name,
    //   permissionIds: selectedPermission?.permission_ID ? [selectedPermission?.permission_ID] : [],
    });
    const [errors, setErrors] = useState([]);
    const [timesChanged, setTimesChanged] = useState(0);
  
    const validateSchema = {
      name: {
        presence: { allowEmpty: false },
      },
    };




    //use effects
    useEffect(() => {
      loadResources();
      return () => {
        dispatch(resetStatePermissions());
      };
    }, []);
  
    useEffect(() => {
      if (dataPutPermission || dataPostPermission) {
        dispatch(
          showSnackbar({
            open: true,
            type: "success",
            message: `Permission ${
                dataPutPermission ? "updated" : "registered"
            } successfully.`,
            timeout: null,
          })
        );
        setShouldRefresh(true);
        dispatch(resetStatePermissions());
        handleClose();
      }
    }, [dataPutPermission, dataPostPermission]);
  
    useEffect(() => {
      if (errorPutPermission || errorPostPermission) {
        dispatch(
          showSnackbar({
            open: true,
            type: "error",
            message:
            errorPutPermission?.message ||
            errorPostPermission?.message ||
              "An error occurred",
          })
        );
      }
    }, [errorPutPermission, errorPostPermission]);
  
    //methods
    const loadResources = () => {
      dispatch(fetchPermissions());
    };
  
    const handleChange = (e) => {
      let inputValue;
      let inputName = e?.target?.name;
  
      if (e.target.type === "checkbox") {
        inputValue = e.target.checked;
      } else {
        inputValue = e?.target?.value;
      }
  
      setFormValues({ ...formValues, [inputName]: inputValue });
  
      setTimesChanged(timesChanged + 1);
    };
  
    const handleSubmit = async (e) => {
      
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
              name: formValues?.name,
            };
  
            if (selectedPermission) {
              let payloadToUpdate = await getObjectDifference(
                selectedPermission,
                _uploadPayload
              );
  
              dispatch(
                updatePermission({
                  id: selectedPermission?.id,
                  payload: payloadToUpdate,
                })
              );
            } else {
              dispatch(addNewPermission(_uploadPayload));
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
            {selectedPermission ? "Update" : "Register"} Permission
          </DialogTitle>
          <DialogContent>
            <DialogContentText id="alert-dialog-description">
              {statusPermissions === "loading" && (
                <LoadingContainer
                  hasBackground={false}
                  message="Loading..."
                  id="loading-register-permission"
                />
              )}
  
              {errorPermissions !== null && (
                <ErrorContainer
                  message="An error occurred!"
                  id="error-container-register-permission"
                  hasBackground={false}
                  onReload={() => {
                    loadResources();
                  }}
                />
              )}
  
              {statusPermissions === "idle" && (permissions || [])?.length >= 0 && (
                <Grid container>
                  <Grid item md={4} sm={12} xs={12} className="padded-grid-item">
                    <TextField
                      key={"input-permission-name"}
                      required
                      margin="dense"
                      fullWidth
                      disabled={isReadOnly}
                      variant="outlined"
                      error={errors["name"] ? true : false}
                      helperText={
                        errors["name"] ? errors.name[0] : null
                      }
                      name="name"
                      id="permission-name"
                      label="Permission Name"
                      autoComplete="new-password"
                      onChange={handleChange}
                      value={formValues?.name?.toUpperCase() || ""}
                    />
                  </Grid>
  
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
                disabled={(statusPutPermission || statusPostPermission) === "loading"}
                onClick={handleSubmit}
              >
                {(statusPutPermission || statusPostPermission) === "loading" && (
                  <CircularProgress
                    color="primary"
                    size={17}
                    style={{ marginRight: "8px" }}
                  />
                )}
                {selectedPermission ? "Update" : "Register"}
              </Button>
            )}
  
            <Button
              id="btn-action-close"
              variant="contained"
              disabled={(statusPutPermission || statusPostPermission) === "loading"}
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
  
  export default UpdatePermissionDialog;
  