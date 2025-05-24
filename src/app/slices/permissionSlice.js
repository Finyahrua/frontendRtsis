import { getPermissions, postPermission, putPermission } from "../../services/apis/permissions";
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

export const permissionSlice = createSliceWithThunks({
  name: "permission",
  initialState: initialState,
  reducers: (create) => ({
    resetStatePermissions: create.reducer((state, { payload }) => {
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
    //* thunks
    fetchPermissions: create.asyncThunk(
      async (payload, { rejectWithValue }) => {
        try {
          const response = await getPermissions(payload);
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
            let { code, data: respObj } = data;
            if (code === "error") {
              state.get.error = { message: respObj };
            } else if (code === 200) {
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
    addNewPermission: create.asyncThunk(
      async (payload, { rejectWithValue }) => {
        try {
          const response = await postPermission(payload);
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

          if (status === 200 || status === 201) {
            let { status, code, data: respObj } = data;
            if (code === 201) {
              state.post.data = data?.message || "Successful";
            } else {
              state.post.error = { message: data?.message || "Failed to register" };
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
    updatePermission: create.asyncThunk(
      async (payload, { rejectWithValue }) => {
        try {
          const response = await putPermission(payload);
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
            let { status, code , data: respObj } = data;
           
            // if (status === "error") {
            //   state.put.error = { message: respObj };
            // } else if (status === "success") {
            //   state.put.data = respObj;
            // }

            if (code === 200 || code === 201 || code === 202) {
              state.put.data = data?.message || "Successful";
            } else {
              state.put.error = { message: data?.message || "Failed to update" };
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

export const { fetchPermissions, addNewPermission, updatePermission, resetStatePermissions } =
  permissionSlice.actions;
export default permissionSlice.reducer;
