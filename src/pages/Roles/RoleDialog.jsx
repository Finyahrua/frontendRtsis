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
  import { fetchRoles } from "../../app/slices/roleSlice";

  import {
    addNewRole,
    resetStateRoles,
    updateRole,
  } from "../../app/slices/roleSlice";

  import {
    fetchPermissions,
    resetStatePermissions
  } from "../../app/slices/permissionSlice";

  import ErrorContainer from "../../components/errorContainer/errorContainer";
  import LoadingContainer from "../../components/loadingContainer/loadingContainer";
  import { getObjectDifference, hasAccess } from "../../utils/utils";
  
  const UpdateRoleDialog = ({ open, handleClose, selectedRole }) => {
    const {
      list: roles,
      status: statusRoles,
      error: errorRoles,
    } = useSelector(({ roles }) => roles.get);

    const {
        list: permissions,
        status: statusPermissions,
        error: errorPermissions,
      } = useSelector(({ permissions }) => permissions.get);
  
    const {
      put: { data: dataPutRole, status: statusPutRole, error: errorPutRole },
      post: { data: dataPostRole, status: statusPostRole, error: errorPostRole },
    } = useSelector(({ roles }) => roles);
  
    const dispatch = useDispatch();
    const [isReadOnly] = useState(
      hasAccess({ type: "name", resource: "EDIT ROLES" }) ? false : true
    );
    const [shouldRefresh, setShouldRefresh] = useState(false);
    const [formValues, setFormValues] = useState({
      name: selectedRole?.name,
    //   permissionIds: selectedRole?.ROLE_ID ? [selectedRole?.ROLE_ID] : [],
    });
    const [errors, setErrors] = useState([]);
    const [timesChanged, setTimesChanged] = useState(0);
  
    const validateSchema = {
      name: {
        presence: { allowEmpty: false },
      },
      permissionIds: {
        presence: { allowEmpty: false },
      },
    };


    // alert(JSON.stringify(selectedRole))


    //use effects
    useEffect(() => {
      loadResources();
      return () => {
        dispatch(resetStateRoles());
      };
    }, []);
  
    useEffect(() => {
      if (dataPutRole || dataPostRole) {
        dispatch(
          showSnackbar({
            open: true,
            type: "success",
            message: `Role ${
                dataPutRole ? "updated" : "registered"
            } successfully.`,
            timeout: null,
          })
        );
        setShouldRefresh(true);
        dispatch(resetStateRoles());
        handleClose();
      }
    }, [dataPutRole, dataPostRole]);
  
    useEffect(() => {
      if (errorPutRole || errorPostRole) {
        dispatch(
          showSnackbar({
            open: true,
            type: "error",
            message:
            errorPutRole?.message ||
            errorPostRole?.message ||
              "An error occurred",
          })
        );
      }
    }, [errorPutRole, errorPostRole]);
  
    //methods
    const loadResources = () => {
      dispatch(fetchRoles());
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
              permissionIds: formValues?.permissionIds ? [formValues?.permissionIds] : []
            };
  
            if (selectedRole) {
              let payloadToUpdate = await getObjectDifference(
                selectedRole,
                _uploadPayload
              );
  
              dispatch(
                updateRole({
                  id: selectedRole?.id,
                  payload: payloadToUpdate,
                })
              );
            } else {
              dispatch(addNewRole(_uploadPayload));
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
            {selectedRole ? "Update" : "Register"} Role
          </DialogTitle>
          <DialogContent>
            <DialogContentText id="alert-dialog-description">
              {statusRoles === "loading" && (
                <LoadingContainer
                  hasBackground={false}
                  message="Loading..."
                  id="loading-register-role"
                />
              )}
  
              {errorRoles !== null && (
                <ErrorContainer
                  message="An error occurred!"
                  id="error-container-register-role"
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
                      key={"input-role-name"}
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
                      id="role-name"
                      label="Role Name"
                      autoComplete="new-password"
                      onChange={handleChange}
                      value={formValues?.name?.toUpperCase() || ""}
                    />
                  </Grid>
  
                  <Grid item md={4} sm={12} xs={12} className="padded-grid-item">
                    <Autocomplete
                      id="permissionIds"
                      fullWidth
                      disabled={isReadOnly}
                      onChange={(e, value) => {
                        if (value) e.preventDefault();
                        handleChange({
                          target: { name: "permissionIds", value: value?.id },
                        });
                      }}
                      options={permissions}
                      getOptionLabel={(option) => option.name}
                      multiple={false}
                      value={
                        permissions?.find((r) => r.id === formValues?.permissionIds) || null
                      }
                      renderInput={(params) => (
                        <TextField
                          required
                          name="permissionIds"
                          autoComplete="permissionIds"
                          fullWidth
                          error={errors["permissionIds"] ? true : false}
                          helperText={errors["permissionIds"] ? errors["permissionIds"][0] : null}
                          {...params}
                          label="Permissions"
                          variant="outlined"
                        />
                      )}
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
                disabled={(statusPutRole || statusPostRole) === "loading"}
                onClick={handleSubmit}
              >
                {(statusPutRole || statusPostRole) === "loading" && (
                  <CircularProgress
                    color="primary"
                    size={17}
                    style={{ marginRight: "8px" }}
                  />
                )}
                {selectedRole ? "Update" : "Register"}
              </Button>
            )}
  
            <Button
              id="btn-action-close"
              variant="contained"
              disabled={(statusPutRole || statusPostRole) === "loading"}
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
  
  export default UpdateRoleDialog;
  