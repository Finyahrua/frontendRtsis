import { configureStore } from "@reduxjs/toolkit";

/*********** import the reducers************/
import commonReducer from "../app/slices/commonSlice";
import userReducer from "../app/slices/userSlice";
import roleReducer from "../app/slices/roleSlice";
/* INJECT SLICE IMPORTS */

/*********** export reducers ************/
export const store = configureStore({
  reducer: {
    common: commonReducer,
    users: userReducer,
    roles: roleReducer,
    /* INJECT SLICE REDUCERS */
  },
});
