import HomeIcon from "@mui/icons-material/HomeRounded";
import { Breadcrumbs, Chip, Grid } from "@mui/material";
import { styled } from "@mui/material/styles";
import React from "react";
import { useLocation } from "react-router-dom";

// Styled breadcrumb chip
const StyledBreadcrumb = styled(Chip)(({ theme }) => ({
  borderRadius: 6,
  backgroundColor: "transparent",
  height: theme.spacing(4),
  color: "#555",
  fontWeight: theme.typography.fontWeightBold,
  cursor: "pointer",
  transition: "all 0.2s ease-in-out",
  "&:hover, &:focus": {
    backgroundColor: theme.palette.grey[300],
    transform: "scale(1.02)",
  },
  "&:active": {
    boxShadow: "none",
    backgroundColor: (theme.palette.grey[500], 0.12),
    color: theme.palette.primary.main,
  },
}));

const BreadCrumbs = () => {
  const { pathname } = useLocation();

  const breadcrumbsMapping = {
    "/": "Home",
    "/dashboard": "Dashboard",
    "/404": "Page Not Found",
  };

  const pathnames = pathname.split("/").filter((x) => x);

  return (
    <Grid
      container
      sx={{
        display: "flex",
        alignItems: "center",
        padding: "0 16px",
      }}
    >
      <Breadcrumbs aria-label="breadcrumb">
        <StyledBreadcrumb
          key="breadCrumb-home"
          component="a"
          href="/"
          label="Home"
          icon={<HomeIcon fontSize="small" />}
        />
        {pathnames.map((value, index) => {
          const last = index === pathnames.length - 1;
          const to = `/${pathnames.slice(0, index + 1).join("/")}`;

          return last ? (
            <StyledBreadcrumb
              key={`breadCrumb-${index}`}
              label={breadcrumbsMapping[to] || value}
              sx={{
                color: "primary.main",
                fontWeight: "bold",
              }}
            />
          ) : (
            <StyledBreadcrumb
              key={`breadCrumb-${index}`}
              component="a"
              href={to}
              label={breadcrumbsMapping[to] || value}
            />
          );
        })}
      </Breadcrumbs>
    </Grid>
  );
};

export default BreadCrumbs;
