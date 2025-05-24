import { configureStore } from "@reduxjs/toolkit";

/*********** import the reducers************/
import commonReducer from "../app/slices/commonSlice";
import userReducer from "../app/slices/userSlice";
import roleReducer from "../app/slices/roleSlice";
import permissionReducer from "../app/slices/permissionSlice";
import authReducer from "../app/slices/authSlice";
import utilitiesReducer from "../app/slices/utilitiesSlice";
/* INJECT SLICE IMPORTS */

/*********** export reducers ************/
export const store = configureStore({
  reducer: {
    common: commonReducer,
    users: userReducer,
    roles: roleReducer,
    permissions: permissionReducer,
    auth: authReducer,
    utilities: utilitiesReducer,
    /* INJECT SLICE REDUCERS */
  },
});
