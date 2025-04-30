import { getRequest, postRequest, putRequest } from "../apiHelpers";

export const getTestings = async (params) => {
  try {
    const res = await getRequest({ url: "testings", query: params });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const postTesting = async (payload) => {
  try {
    const res = await postRequest({ url: "testings", payload });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const putTesting = async ({ id, payload }) => {
  try {
    const res = await putRequest({
      url: "testings",
      query: { TESTING_ID: id },
      payload,
    });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};
