import CloseIcon from "@mui/icons-material/MenuOpen";
import { IconButton } from "@mui/material";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { showNavbar } from "../../app/slices/commonSlice";
import logo from "../../assets/images/logo.png";
import AppMenuItem from "../appMenuItem/appMenuItem";

//* icons
import IconDashboard from "@mui/icons-material/GridViewRounded";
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
        <span id="title">{`{"SYSTEM NAME"}`}</span>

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
