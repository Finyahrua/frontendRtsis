import { createSliceWithThunks } from "../../utils/utils";

const initialState = {
  snackbar: {
    open: false,
    timeout: 3000,
    message: "",
    type: "info",
  },
  navbarVisibility: localStorage.getItem("navbarVisibility") !== "false",
};

export const commonSlice = createSliceWithThunks({
  name: "commonSlice",
  initialState: initialState,
  reducers: (create) => ({
    resetStateCommon: create.reducer((state, { payload }) => {
      if (payload) {
        for (let key in payload) {
          state[`${payload[key]}`] = initialState[`${payload[key]}`];
        }
      } else {
        for (let key in initialState) {
          state[key] = initialState[key];
        }
      }
    }),
    showSnackbar: create.reducer((state, { payload }) => {
      state.snackbar = { ...state.snackbar, ...payload };
    }),
    hideSnackbar: create.reducer((state) => {
      state.snackbar.open = false;
    }),
    showNavbar: create.reducer((state, { payload }) => {
      state.navbarVisibility = payload;
      localStorage.setItem("navbarVisibility", payload);
    }),
  }),
});

export const { showSnackbar, hideSnackbar, showNavbar } = commonSlice.actions;
export default commonSlice.reducer;
