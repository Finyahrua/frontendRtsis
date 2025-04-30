import { getRequest, postRequest, putRequest } from "../apiHelpers";

export const getTest1s = async (params) => {
  try {
    const res = await getRequest({ url: "test1s", query: params });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const postTest1 = async (payload) => {
  try {
    const res = await postRequest({ url: "test1s", payload });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const putTest1 = async ({ id, payload }) => {
  try {
    const res = await putRequest({
      url: "test1s",
      query: { TEST1_ID: id },
      payload,
    });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};
