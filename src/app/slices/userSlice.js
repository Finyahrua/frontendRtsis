import { getUsers, postUser, putUser } from "../../services/apis/users";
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

export const userSlice = createSliceWithThunks({
  name: "users",
  initialState: initialState,
  reducers: (create) => ({
    resetStateUsers: create.reducer((state, { payload }) => {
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
    fetchUsers: create.asyncThunk(
      async (payload, { rejectWithValue }) => {
        try {
          const response = await getUsers(payload);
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
          //handle the states correctly on actual application
          state.get.status = "idle";
          state.get.list = payload;
          // const { status, data } = payload;
          // if (status === 200) {
          //   let { status, data: respObj } = data;
          //   if (status === "error") {
          //     state.get.error = { message: respObj };
          //   } else if (status === "success") {
          //     state.get.list = respObj;
          //   }
          // } else {
          //   state.get.error = {
          //     message: data?.message || "An error occurred",
          //   };
          // }
          // state.get.status = "idle";
        },
      }
    ),
    addNewUser: create.asyncThunk(
      async (payload, { rejectWithValue }) => {
        try {
          const response = await postUser(payload);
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
            let { status, data: respObj } = data;
            if (status === "error") {
              state.post.error = { message: respObj };
            } else if (status === "success") {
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
    updateUser: create.asyncThunk(
      async (payload, { rejectWithValue }) => {
        try {
          const response = await putUser(payload);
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
            let { status, data: respObj } = data;
            if (status === "error") {
              state.put.error = { message: respObj };
            } else if (status === "success") {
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
  fetchUsers,
  addNewUser,
  updateUser,
  userESign,
  resetStateUsers,
  fetchUserSignatures,
} = userSlice.actions;
export default userSlice.reducer;
