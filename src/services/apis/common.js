import { fakeDb } from "../../@fake-db/fakeDb";
// import { getRequest } from "../services/apiHelpers";

// export const getInstitutions = async (params) => {
//   try {
//     const res = await getRequest({ url: "/institutions", query: params });
//     return res;
//   } catch (error) {
//     throw new Error(error.message);
//   }
// };
export const getInstitutions = async () => {
  try {
    const res = fakeDb.institutions;
    return res;
  } catch (error) {
    throw new Error("Failed to fetch intitutions: " + error.message);
  }
};
