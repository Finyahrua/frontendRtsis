import { getRequest, postRequest, putRequest } from "../apiHelpers";

export const getPermissions = async (params) => {
  try {
    const res = await getRequest({ url: "api/permissions", query: params });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const postPermission = async (payload) => {
  try {
    const res = await postRequest({ url: "api/permissions", payload: payload });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const putPermission = async ({ id, payload }) => {
  try {
    const res = await putRequest({
      url: "api/permissions/"+id,
      payload: payload
    });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};
