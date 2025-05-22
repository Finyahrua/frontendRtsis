import {
  getUtilities,
  postUtilitie,
  putUtilitie,
} from "../../services/apis/utilities";
import { createSliceWithThunks } from "../../utils/utils";

const initialState = {
  get: {
    list: null,
    status: "idle",
    error: null,
  },
  post: {
    data: null,
    status: "idle",
    error: null,
  },
  put: {
    data: null,
    status: "idle",
    error: null,
  },
};

export const utilitiesSlice = createSliceWithThunks({
  name: "utilities",
  initialState,
  reducers: (create) => ({
    resetStateUtilities: create.reducer((state, { payload }) => {
      if (payload) {
        payload.forEach((key) => {
          state[key] = initialState[key];
        });
      } else {
        Object.keys(initialState).forEach((key) => {
          state[key] = initialState[key];
        });
      }
    }),

    //* thunks
    fetchUtilities: create.asyncThunk(
      async (payload, { rejectWithValue }) => {
        try {
          const response = await getUtilities(payload);
          return response;
        } catch (err) {
          return rejectWithValue(err.message);
        }
      },
      {
        pending: (state) => {
          state.get.status = "loading";
        },
        rejected: (state, action) => {
          state.get.status = "failed";
          state.get.error = action.error;
        },
        fulfilled: (state, { payload }) => {
          const { status, data } = payload;
          if (status === 200) {
            const { status: respStatus, data: respObj } = data;
            if (respStatus === "error") {
              state.get.error = { message: respObj };
            } else if (respStatus === "success") {
              state.get.list = respObj;
            }
          } else {
            state.get.error = {
              message: data?.message || "An error occurred",
            };
          }
          state.get.status = "idle";
        },
      }
    ),

    addNewUtilitie: create.asyncThunk(
      async (payload, { rejectWithValue }) => {
        try {
          const response = await postUtilitie(payload);
          return response;
        } catch (err) {
          return rejectWithValue(err.message);
        }
      },
      {
        pending: (state) => {
          state.post.status = "loading";
        },
        rejected: (state, action) => {
          state.post.status = "failed";
          state.post.error = action.error;
        },
        fulfilled: (state, { payload }) => {
          const { status, data } = payload;
          if (status === 200) {
            const { status: respStatus, data: respObj } = data;
            if (respStatus === "error") {
              state.post.error = { message: respObj };
            } else if (respStatus === "success") {
              state.post.data = respObj;
            }
          } else {
            state.post.error = {
              message: data?.message || "An error occurred",
            };
          }
          state.post.status = "idle";
        },
      }
    ),

    updateUtilitie: create.asyncThunk(
      async (payload, { rejectWithValue }) => {
        try {
          const response = await putUtilitie(payload);
          return response;
        } catch (err) {
          return rejectWithValue(err.message);
        }
      },
      {
        pending: (state) => {
          state.put.status = "loading";
        },
        rejected: (state, action) => {
          state.put.status = "failed";
          state.put.error = action.error;
        },
        fulfilled: (state, { payload }) => {
          const { status, data } = payload;
          if (status === 200) {
            const { status: respStatus, data: respObj } = data;
            if (respStatus === "error") {
              state.put.error = { message: respObj };
            } else if (respStatus === "success") {
              state.put.data = respObj;
            }
          } else {
            state.put.error = {
              message: data?.message || "An error occurred",
            };
          }
          state.put.status = "idle";
        },
      }
    ),
  }),
});

export const {
  fetchUtilities,
  addNewUtilitie,
  updateUtilitie,
  resetStateUtilities,
} = utilitiesSlice.actions;

export default utilitiesSlice.reducer;
