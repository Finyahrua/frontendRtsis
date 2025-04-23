import { configureStore } from "@reduxjs/toolkit";

/*********** import the reducers************/
import commonReducer from "../app/slices/commonSlice";

/*********** export reducers ************/
export const store = configureStore({
  reducer: {
    common: commonReducer,
  },
});
