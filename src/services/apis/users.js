/**
 * @description: This file contains the API calls related to user management.
 * It includes functions to get, create, and update users.
 * For actual use, delete the fake apis calls to local db and uncomment this commented code to handle
 * real API requests.
 * @author: Finyahrua A. John
 */

// import { getRequest, postRequest, putRequest } from "../apiHelpers";
import { getRequest, postRequest } from "../apiHelpers";
export const getUsers = async (params) => {
  try {
    const res = await getRequest({ url: "api/users", query: params });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const postUser = async (payload) => {
  try {
    const res = await postRequest({ url: "api/users", payload: payload });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};

// export const putUser = async ({ id, payload }) => {
//   try {
//     const res = await putRequest({
//       url: "users",
//       payload: payload,
//       query: { USER_ID: id },
//     });
//     return res;
//   } catch (error) {
//     throw new Error(error.message);
//   }
// };

import { createUser, fakeDb, updateUser } from "../../@fake-db/fakeDb";

// export const getUsers = async () => {
//   try {
//     //add delay to simulate network request
//     await new Promise((resolve) => setTimeout(resolve, 1000));
//     const res = fakeDb.users;
//     return res;
//   } catch (error) {
//     throw new Error("Failed to fetch users: " + error.message);
//   }
// };

// // Simulate creating a new user in the fake database
// export const postUser = async (payload) => {
//   try {
//     const res = await createUser(payload); // Simulating user creation
//     return res; // Returning the created user
//   } catch (error) {
//     throw new Error("Failed to create user: " + error.message);
//   }
// };

// Simulate updating an existing user in the fake database
export const putUser = async ({ id, payload }) => {
  try {
    const res = await updateUser(id, payload); // Simulating user update
    return res; // Returning the updated user
  } catch (error) {
    throw new Error("Failed to update user: " + error.message);
  }
};
