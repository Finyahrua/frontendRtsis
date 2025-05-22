import { getRequest, postRequest, putRequest } from "../apiHelpers";

export const getUtilities = async (params) => {
  try {
    const res = await getRequest({ url: "utilities", query: params });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const postUtilitie = async (payload) => {
  try {
    const res = await postRequest({ url: "utilities", payload });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const putUtilitie = async ({ id, payload }) => {
  try {
    const res = await putRequest({
      url: "utilities",
      query: { UTILITIE_ID: id },
      payload,
    });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};
