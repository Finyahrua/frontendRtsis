import { configureStore } from "@reduxjs/toolkit";

/*********** import the reducers************/
import commonReducer from "../app/slices/commonSlice";
import userReducer from "../app/slices/userSlice";
import roleReducer from "../app/slices/roleSlice";
import authReducer from "../app/slices/authSlice";
/* INJECT SLICE IMPORTS */

/*********** export reducers ************/
export const store = configureStore({
  reducer: {
    common: commonReducer,
    users: userReducer,
    roles: roleReducer,
    auth: authReducer,
    /* INJECT SLICE REDUCERS */
  },
});
