import LogoutIcon from "@mui/icons-material/LogoutRounded";
import MenuIcon from "@mui/icons-material/MenuRounded";
import { IconButton, Tooltip } from "@mui/material";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { showNavbar } from "../../app/slices/commonSlice";
import BreadCrumbs from "../breadcrumbs.jsx";
import "./header.css";

const Header = () => {
  const { navbarVisibility } = useSelector(({ common }) => common);
  const dispatch = useDispatch();

  return (
    <div className="header">
      <div className="left">
        {!navbarVisibility && (
          <Tooltip title="Show Navigation">
            <IconButton onClick={() => dispatch(showNavbar(true))}>
              <MenuIcon />
            </IconButton>
          </Tooltip>
        )}
        <BreadCrumbs />
      </div>
      <div className="right">
        {/* Username and institution should come from the active session */}
        <div className="user-details">
          User Name | <span>{"Institution/Branch Name"}</span>
        </div>

        <Tooltip title="Logout">
          <IconButton
            onClick={() => {
              console.log("logout");
            }}
          >
            <LogoutIcon color="primary" />
          </IconButton>
        </Tooltip>
      </div>
    </div>
  );
};

export default Header;
