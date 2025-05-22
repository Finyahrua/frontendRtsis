import { postRequest } from "../apiHelpers";

export const postLogin = async (payload) => {
  try {
    const res = await postRequest({
      url: "/api/authentication/ldap/signin",
      payload: payload,
    });

    return res;
  } catch (e) {
    console.log("error om=n login", e);
    throw new Error(e);
  }
};

export const postResetPassword = async (payload) => {
  try {
    const res = await postRequest({
      url: "/auth/password/reset",
      payload: payload,
    });
    return res;
  } catch (e) {
    throw new Error(e);
  }
};

export const postLogout = async () => {
  try {
    const res = await postRequest({ url: "/auth/logout" });
    return res;
  } catch (e) {
    throw new Error(e);
  }
};

export const postESign = async (payload) => {
  try {
    const response = postRequest({ url: "auth/sign", payload: payload });
    return response;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const postSignDocument = async (payload) => {
  try {
    // eslint-disable-next-line no-unused-vars
    const reqOpts = {
      headers: {
        // Authorization: `Bearer ${activeSession?.TOKEN}`,
        "Content-Type": "application/json",
        Accept: "application/json",
        "sys-code": "PCP",
        "sys-passcode": "6d09e808-ad78-4d48-a2bb-edc50dd8c216",
        sysName: "Price Comparator",
        username: payload?.username,
        password: payload?.password,
      },
      validateStatus: (status) => {
        return status < 500;
      },
    };
    // const response = await bdssApi.post(
    //   "dss/v1/api/index",
    //   payload?.body,
    //   reqOpts
    // );
    return;
  } catch (error) {
    throw new Error(error.message);
  }
};
