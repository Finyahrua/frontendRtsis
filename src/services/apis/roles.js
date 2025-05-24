import { getRequest, postRequest, putRequest } from "../apiHelpers";

export const getRoles = async (params) => {
  try {
    const res = await getRequest({ url: "api/roles", query: params });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const postRole = async (payload) => {
  try {
    const res = await postRequest({ url: "api/roles", payload: payload });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const putRole = async ({ id, payload }) => {
  try {
    const res = await putRequest({
      url: "api/roles/"+id,
      payload: payload
    });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};
