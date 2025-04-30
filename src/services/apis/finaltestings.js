import { getRequest, postRequest, putRequest } from "../apiHelpers";

export const getFinaltestings = async (params) => {
  try {
    const res = await getRequest({ url: "finaltestings", query: params });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const postFinaltesting = async (payload) => {
  try {
    const res = await postRequest({ url: "finaltestings", payload });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const putFinaltesting = async ({ id, payload }) => {
  try {
    const res = await putRequest({
      url: "finaltestings",
      query: { FINALTESTING_ID: id },
      payload,
    });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};
