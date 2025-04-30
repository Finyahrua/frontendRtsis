import { getRequest, postRequest, putRequest } from "../apiHelpers";

export const getTestingsfinal = async (params) => {
  try {
    const res = await getRequest({ url: "testingsfinal", query: params });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const postTestingsfinal = async (payload) => {
  try {
    const res = await postRequest({ url: "testingsfinal", payload });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const putTestingsfinal = async ({ id, payload }) => {
  try {
    const res = await putRequest({
      url: "testingsfinal",
      query: { TESTINGSFINAL_ID: id },
      payload,
    });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};
