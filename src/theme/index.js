import { createTheme } from "@mui/material/styles";
import overrides from "./overrides";
import palette from "./palette";
import typography from "./typography";

const theme = createTheme({
  palette,
  typography,
  overrides,
  components: {
    MuiTextField: {
      InputProps: {
        autoComplete: "off",
      },
      defaultProps: {
        size: "small",
      },
    },
  },
});

export default theme;
