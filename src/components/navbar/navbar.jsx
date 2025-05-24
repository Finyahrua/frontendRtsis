import CloseIcon from "@mui/icons-material/MenuOpen";
import { IconButton } from "@mui/material";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { showNavbar } from "../../app/slices/commonSlice";
import logo from "../../assets/images/logo.png";
import AppMenuItem from "../appMenuItem/appMenuItem";

//* icons
import IconReports from "@mui/icons-material/Assessment";
import CorporateFareIcon from "@mui/icons-material/CorporateFare";
import IconRoles from "@mui/icons-material/FactCheck";
import IconDashboard from "@mui/icons-material/GridViewRounded";
import IconLogs from "@mui/icons-material/List";
import IconPeople from "@mui/icons-material/People";
import IconConfigurations from "@mui/icons-material/PermDataSetting";
import IconAdministration from "@mui/icons-material/Settings";
import SmartButtonIcon from "@mui/icons-material/SmartButton";

import "./navbar.css";

// eslint-disable-next-line no-unused-vars
const Navbar = (props) => {
  const dispatch = useDispatch();
  const { navbarVisibility } = useSelector(({ common }) => common);

  const handleCloseNav = () => {
    dispatch(showNavbar(false));
  };

  const listNavItems = [
    { name: "Dashboard", link: "/dashboard", icon: <IconDashboard /> },
    {
      name: "Components",
      link: "/components",
      icon: <SmartButtonIcon />,
    },
    {
      name: "Forms",
      link: "/forms",
      icon: <SmartButtonIcon />,
    },
        {
      name: "Utilities",
      link: "/utilities",
      icon: <SmartButtonIcon />,
    },
    /* INJECT NAV ITEMS */
    { name: "Reports", link: "/reports", icon: <IconReports /> },
    {
      name: "Administration",
      link: "/administration",
      icon: <IconAdministration />,
      items: [
        { name: "Users", link: "/administration/users", icon: <IconPeople /> },
        { name: "Roles", link: "/administration/roles", icon: <IconRoles /> },
        { name: "Permissions", link: "/administration/permissions", icon: <IconRoles /> },
        {
          name: "Institutions",
          link: "/institutions",
          icon: <CorporateFareIcon />,
        },
        {
          name: "Configurations",
          link: "/configurations",
          icon: <IconConfigurations />,
        },
        { name: "Logs", link: "/logs", icon: <IconLogs /> },
      ],
    },
  ];

  const NavMenu = () => {
    return (
      <>
        <div className="navbar-menu-list">
          {listNavItems.map((item, index) => (
            <AppMenuItem item={item} key={"nav-item-lvl1" + index} />
          ))}
        </div>
      </>
    );
  };

  return (
    <div className={`navbar ${navbarVisibility ? "visible" : ""}`}>
      <div className="navbar-header">
        <img id="logo" src={logo} alt="BOT" />
        <span id="title">{`{"SYSTEM ALIAS"}`}</span>

        <div className="navbar-close">
          <IconButton onClick={handleCloseNav}>
            <CloseIcon fontSize="medium" />
          </IconButton>
        </div>
      </div>
      <div className="navbar-body">{NavMenu()}</div>
    </div>
  );
};

export default Navbar;
