import IconEdit from "@mui/icons-material/Edit";
import { Button } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { showSnackbar } from "../../app/slices/commonSlice";
import { fetchUsers, resetStateUsers } from "../../app/slices/userSlice";
import AppDataTable from "../../components/appDataTable/appDataTable";
import EmptyDataContainer from "../../components/emptyDataContainer/emptyDataContainer";
import ErrorContainer from "../../components/errorContainer/errorContainer";
import LoadingContainer from "../../components/loadingContainer/loadingContainer";
import { Chip } from "@mui/material";
import UserDialog from "./UserDialog";

const UserList = () => {
  const { list, error, status } = useSelector(({ users }) => users.get);
  const dispatch = useDispatch();
  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [open, setOpen] = useState(false);

  const _fetchListParams = (() => {
    let _params = {};

    return _params;
  })();

  const columns = [
    {
      name: "email",
      label: "Email",
    },
    {
      name: "firstName",
      label: "First Name",
    },
    {
      name: "middleName",
      label: "Middle Name",
    },
    {
      name: "lastName",
      label: "Last Name",
    },
    // {
    //   name: "roles",
    //   label: "Role",
    //   options: {
    //     render: (_value, row) => row.roles.map((role) => role.name).join(", "),
    //   },
    // },

    // {
    //   name: "STATUSDISPLAY",
    //   label: "Status",
    //   options: {
    //     align: "left",
    //     render: (value) => {
    //       const bgMap = {
    //         ACTIVE: "#4caf50",
    //         INACTIVE: "#727E73FF",
    //       };
    //       return (
    //         <Chip
    //           label={value}
    //           size="small"
    //           style={{
    //             backgroundColor: bgMap[value] || "#ccc",
    //             color: "#fff", // or choose per‐status
    //           }}
    //         />
    //       );
    //     },
    //   },
    // },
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
    dispatch(fetchUsers());
  }, [dispatch]);

  useEffect(() => {
    if (list?.length > 0) {
      let _list = [];
      list.forEach((user) => {
        _list.push({
          ...user,
          STATUSDISPLAY: translateStatus(user.STATUS).toUpperCase(),
        });
      });
      setUserList(_list);
    } else {
      setUserList([]);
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
          Register User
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
            dispatch(resetStateUsers());
            dispatch(fetchUsers(_fetchListParams));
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
                setSelectedUser(item);
                setOpen(true);
              },
            },
          ]}
          actionIcon={<IconEdit color="secondary" />}
          columns={columns}
          data={userList}
          emptyMessage="No users found"
          rowsPerPageOptions={[10, 20, 50, 100]}
          downloadFileName="System Users"
        />
      )}

      {open && (
        <UserDialog
          selectedUser={selectedUser}
          open={open}
          handleClose={() => {
            dispatch(fetchUsers());
            setSelectedUser(null);
            setOpen(false);
          }}
        />
      )}
    </>
  );
};

export default UserList;
