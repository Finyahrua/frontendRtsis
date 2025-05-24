import IconEdit from "@mui/icons-material/Edit";
import { Button } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { showSnackbar } from "../../app/slices/commonSlice";
import { fetchPermissions, resetStatePermissions } from "../../app/slices/permissionSlice";
import AppDataTable from "../../components/appDataTable/appDataTable";
import EmptyDataContainer from "../../components/emptyDataContainer/emptyDataContainer";
import ErrorContainer from "../../components/errorContainer/errorContainer";
import LoadingContainer from "../../components/loadingContainer/loadingContainer";
import { Chip } from "@mui/material";
import PermissionDialog from "./PermissionDialog";

const PermissionList = () => {
  const { list, error, status } = useSelector(({ permissions }) => permissions.get);
  const dispatch = useDispatch();
  const [permissionList, setPermissionList] = useState([]);
  const [selectedPermission, setSelectedPermission] = useState(null);
  const [open, setOpen] = useState(false);

  const _fetchListParams = (() => {
    let _params = {};

    return _params;
  })();

  const columns = [
    {
      name: "name",
      label: "Name",
    },    
  ];

  const translateStatus = (status) => {
    switch (status) {
      case "A":
        return "Active";
      case "I":
        return "Inactive";
      case "D":
        return "Disabled";
      default:
        return "N/A";
    }
  };

  useEffect(() => {
    dispatch(fetchPermissions());
  }, [dispatch]);

  useEffect(() => {
    if (list?.length > 0) {
      let _list = [];
      list.forEach((permission) => {
        _list.push({
          ...permission,
        });
      });
      setPermissionList(_list);
    } else {
      setPermissionList([]);
    }
  }, [list]);

  return (
    <>
      <div className="container-100 mb-20 "></div>
      <div className="flex-row">
        <Button
          color="primary"
          variant="contained"
          onClick={() => {
            setOpen(true);
          }}
        >
          Register Permission
        </Button>
      </div>

      {status === "loading" && (
        <LoadingContainer
          hasBackground={true}
          message="Loading users"
          id="loading-container-users"
        />
      )}

      {error !== null && status !== "loading" && (
        <ErrorContainer
          id="error-container-users"
          hasBackground={true}
          message={error?.message || "An error occurred"}
          onReload={() => {
            dispatch(resetStatePermissions());
            dispatch(fetchPermissions(_fetchListParams));
          }}
        />
      )}

      {status === "idle" && list?.length <= 0 && (
        <EmptyDataContainer
          message="No users found"
          hasBackground={true}
          id="empty-data-users"
        />
      )}

      {list?.length > 0 && error === null && status === "idle" && (
        <AppDataTable
          id="users-list"
          action={[
            {
              action: "Update",
              onClick: (item) => {
                if (item?.STATUS === "D") {
                  dispatch(
                    showSnackbar({
                      open: true,
                      message: "User is disabled. Update is not allowed",
                      timeout: 3000,
                      type: "error",
                    })
                  );
                  return;
                }
                setSelectedPermission(item);
                setOpen(true);
              },
            },
          ]}
          actionIcon={<IconEdit color="secondary" />}
          columns={columns}
          data={permissionList}
          emptyMessage="No permission found"
          rowsPerPageOptions={[10, 20, 50, 100]}
          downloadFileName="System Permission"
        />
      )}

      {open && (
        <PermissionDialog
          selectedPermission={selectedPermission}
          open={open}
          handleClose={() => {
            dispatch(fetchPermissions());
            setSelectedPermission(null);
            setOpen(false);
          }}
        />
      )}
    </>
  );
};

export default PermissionList;