/**
 * @author Finyahrua A. John
 * @date 2025-04-24
 * @location Dodoma, Tanzania
 * @description This file contains the API service configurations for the application.
 * It includes the creation of axios instances for different services and error handling.
 * It also provides a function to inject the store for dispatching actions.
 * @version 1.0
 * */

import axios from "axios";
import { ADMIN_SERVICE_URL, NOTIFICATION_SERVICE_URL } from "../utils/configs";

// Function to create an axios instance
const createApiInstance = (baseURL, timeout = 300000) => {
  return axios.create({
    baseURL: baseURL,
    timeout: timeout,
    headers: {
      "Content-Type": "application/json",
    },
  });
};

const handleResponseError = (error, dispatch) => {
  if (!error.response) {
    // Log and handle the case where there's no response (e.g., network error)
    console.error("Server unreachable", error);
    throw new Error(`Server unreachable: ${error?.message}`);
  }

  if (error.response.status === 401) {
    // Trigger logout or signOut action
    // dispatch(signOut());
  }

  // Throw an error with the message from the response
  throw new Error(`Error: ${error.response?.data?.message || error.message}`);
};

// ADMIN API
export const serverApi = createApiInstance(ADMIN_SERVICE_URL);

serverApi.interceptors.response.use(
  (response) => response,
  (error) => handleResponseError(error)
);

// NOTIFICATION API
export const notificationServiceApi = createApiInstance(
  NOTIFICATION_SERVICE_URL,
  180000
);

notificationServiceApi.interceptors.response.use(
  (response) => response,
  (error) => handleResponseError(error)
);

// Function to inject the store for dispatching actions
export const injectStore = (store) => {
  // Optionally, save store to use later
  // store.dispatch(signOut());
};
