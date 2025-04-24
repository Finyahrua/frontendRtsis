import { getRequest } from "../services/apiHelpers";

export const getInstitutions = async (params) => {
  try {
    const res = await getRequest({ url: "/institutions", query: params });
    return res;
  } catch (error) {
    throw new Error(error.message);
  }
};
