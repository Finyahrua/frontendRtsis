import { getInstitutions } from "../../services/apis/common";
import { createSliceWithThunks } from "../../utils/utils";

const initialState = {
  snackbar: {
    open: false,
    timeout: 3000,
    message: "",
    type: "info",
  },
  navbarVisibility: localStorage.getItem("navbarVisibility") !== "false",
  institutions: {
    list: null,
    error: null,
    status: "idle",
  },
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
    fetchInstitutions: create.asyncThunk(
      async (payload, { rejectWithValue }) => {
        try {
          const response = await getInstitutions(payload);
          return response;
        } catch (err) {
          return rejectWithValue(err.message);
        }
      },
      {
        pending: (state) => {
          state.institutions.status = "loading";
        },
        rejected: (state, action) => {
          state.institutions.status = "failed";
          state.institutions.error = action.error;
        },
        fulfilled: (state, { payload }) => {
          state.institutions.status = "idle";
          state.institutions.list = payload;
          // const { status, data } = payload;
          // if (status === 200) {
          //   let { status, data: respObj } = data;
          //   if (status === "error") {
          //     state.institutions.error = { message: respObj };
          //   } else if (status === "success") {
          //     state.institutions.list = respObj;
          //   }
          // } else {
          //   state.institutions.error = {
          //     message: data?.message || "An error occurred",
          //   };
          // }
          // state.institutions.status = "idle";
        },
      }
    ),
  }),
});

export const { showSnackbar, hideSnackbar, showNavbar, fetchInstitutions } =
  commonSlice.actions;
export default commonSlice.reducer;
