import {
  postLogin,
  postLogout,
  postResetPassword,
  postSignDocument,
} from "../../services/apis/auth";
import { createSliceWithThunks } from "../../utils/utils";

const initialState = {
  activeSession: localStorage.getItem("activeSession")
    ? JSON.parse(localStorage.getItem("activeSession"))
    : null,
  login: {
    data: null,
    status: "idle",
    error: null,
  },
  ResetPassword: {
    data: null,
    status: "idle",
    error: null,
  },
  otp: {
    data: null,
    status: "idle",
    error: null,
    user: null,
  },
  sign: {
    data: null,
    status: "idle",
    error: null,
  },
};

export const authSlice = createSliceWithThunks({
  name: "authSlice",
  initialState: initialState,
  reducers: (create) => ({
    resetStateAuth: create.reducer((state, { payload }) => {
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
    logout: create.reducer((state) => {
      state.activeSession = null;
      window.location.replace("/login");
      localStorage.removeItem("activeSession");
    }),
    //* thunks
    doLogin: create.asyncThunk(
      async (payload, { rejectWithValue }) => {
        try {
          const response = await postLogin(payload);
          return response;
        } catch (err) {
          return rejectWithValue(err.message);
        }
      },
      {
        pending: (state) => {
          state.login.status = "loading";
        },
        rejected: (state, action) => {
          state.login.status = "failed";
          state.login.error = action.error;
        },
        fulfilled: (state, { payload }) => {
          const { status, data } = payload;
          // alert(JSON.stringify(data))
          if (status === 200) {
            let { code, data: respObj } = data;
            //alert(JSON.stringify(respObj))
            if (code === "error") {
              state.login.error = { message: respObj };
            } else if (code === 200) {
              localStorage.setItem("activeSession", JSON.stringify(respObj));
              state.activeSession = respObj;
              state.login.data = "dashboard";
            }
          } else {
            state.login.error = {
              message: data?.message || "An error occurred",
            };
          }
          state.login.status = "idle";
        },
      }
    ),
    resetPassword: create.asyncThunk(
      async (payload, { rejectWithValue }) => {
        try {
          const response = await postResetPassword(payload);
          return response;
        } catch (err) {
          return rejectWithValue(err.message);
        }
      },
      {
        pending: (state) => {
          state.ResetPassword.status = "loading";
        },
        rejected: (state, action) => {
          state.ResetPassword.status = "failed";
          state.ResetPassword.error = action.error;
        },
        fulfilled: (state, { payload }) => {
          const { status, data } = payload;
          if (status === 200 || status === 201 || status === 202) {
            state.ResetPassword.data = "login";
          } else {
            state.ResetPassword.error = {
              message: data?.message || "An error occurred",
            };
          }
          state.ResetPassword.status = "idle";
        },
      }
    ),
    useLogout: create.asyncThunk(
      async ({ rejectWithValue }) => {
        try {
          const response = await postLogout();
          return response;
        } catch (err) {
          return rejectWithValue(err.message);
        }
      },
      {
        pending: () => {},
        rejected: (state, action) => {
          state.login.status = "failed";
          state.login.error = action.error;
        },
        fulfilled: () => {},
      }
    ),
    signDocument: create.asyncThunk(
      async (payload, { rejectWithValue }) => {
        try {
          const response = await postSignDocument(payload);
          return response;
        } catch (err) {
          return rejectWithValue(err.message);
        }
      },
      {
        pending: (state) => {
          state.sign.status = "loading";
        },
        rejected: (state, action) => {
          state.sign.status = "failed";
          state.sign.error = action.error;
        },
        fulfilled: (state, { payload }) => {
          const { status, data } = payload;
          if (status === 200 || status === 201 || status === 202) {
            state.sign.data = data;
          } else {
            state.sign.error = {
              message: data?.message || "An error occurred",
            };
          }
          state.sign.status = "idle";
        },
      }
    ),
  }),
});

export const { resetStateAuth, logout, doLogin, useLogout, resetPassword } =
  authSlice.actions;
export default authSlice.reducer;
