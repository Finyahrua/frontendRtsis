import IconExpandLess from "@mui/icons-material/ExpandLess";
import IconExpandMore from "@mui/icons-material/ExpandMore";
import { ListItemIcon } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useLocation } from "react-router-dom";
import "./appMenuItem.css";

const AppMenuItem = ({ item, padded = false }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (item.items != null) {
      // Check if any child item matches the exact location OR starts with the parent link
      let matchFound = item.items.some((i) =>
        location.pathname.startsWith(i.link)
      );
      setIsExpanded(matchFound);
    } else {
      // Activate if the current location starts with the parent link
      setIsActive(location.pathname.startsWith(item.link));
    }
  }, [location, item]);

  const BuildTailingIcon = () => {
    if (item.items != null) {
      if (isExpanded)
        return (
          <div className="tailing-icon">
            <IconExpandLess />
          </div>
        );
      else
        return (
          <div className="tailing-icon">
            <IconExpandMore />
          </div>
        );
    } else return <></>;
  };

  return (
    <>
      <button
        onClick={(e) => {
          e.preventDefault();
          if (item.items != null) {
            setIsExpanded(!isExpanded);
          } else {
            navigate(item.link);
          }
        }}
        className={`app-menu-item ${padded ? "padded-menu-item" : ""} ${
          isActive ? "active" : ""
        }`}
      >
        <div className="app-menu-item-left">
          {item.icon != null && (
            <ListItemIcon className={"icon " + (isActive ? "active-icon" : "")}>
              {item.icon}
            </ListItemIcon>
          )}

          <div className="app-menu-item-text">{item.name}</div>
        </div>

        <div className="app-menu-item-right">{BuildTailingIcon()}</div>

        <div
          className="active-marker"
          style={{ display: isActive ? "block" : "none" }}
        ></div>
      </button>

      {isExpanded && <div className="app-menu-item-divider"></div>}

      {item.items != null && isExpanded && (
        <div className="app-menu-item-collapse">
          {item.items.map((i, index) => (
            <AppMenuItem key={"nav-item-lvl2" + index} item={i} padded={true} />
          ))}
        </div>
      )}
    </>
  );
};

export default AppMenuItem;
