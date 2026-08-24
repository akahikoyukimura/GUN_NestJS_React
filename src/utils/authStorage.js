import { AUTH_PERSISTENCE } from "../constants/toastTypes";

const ACCESS_TOKEN_KEY = "access_token";
const AUTH_PERSISTENCE_KEY = "auth_persistence";

export const saveToken = (token, rememberMe, user) => {
  console.log("user--------------", user);

  // Clear previous token from both places
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  sessionStorage.removeItem(AUTH_PERSISTENCE_KEY);
  localStorage.removeItem(AUTH_PERSISTENCE_KEY);

  if (rememberMe) {
    localStorage.setItem(ACCESS_TOKEN_KEY, token);
    localStorage.setItem(AUTH_PERSISTENCE_KEY, AUTH_PERSISTENCE.PERSISTENT);
    user && localStorage.setItem("user", user);
  } else {
    sessionStorage.setItem(ACCESS_TOKEN_KEY, token);
    sessionStorage.setItem(AUTH_PERSISTENCE_KEY, AUTH_PERSISTENCE.SESSION);
    user && sessionStorage.setItem("user", user);
  }
};

export const getToken = () => {
  return (
    localStorage.getItem(ACCESS_TOKEN_KEY) ||
    sessionStorage.getItem(ACCESS_TOKEN_KEY)
  );
};

export const getPersistence = () => {
  return (
    localStorage.getItem(AUTH_PERSISTENCE_KEY) ||
    sessionStorage.getItem(AUTH_PERSISTENCE_KEY)
  );
};

export const saveRefreshedToken = (token) => {
  const persistence = getPersistence();

  if (persistence === AUTH_PERSISTENCE.PERSISTENT) {
    localStorage.setItem(ACCESS_TOKEN_KEY, token);
  } else {
    sessionStorage.setItem(ACCESS_TOKEN_KEY, token);
  }
};

export const clearToken = () => {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  sessionStorage.removeItem(ACCESS_TOKEN_KEY);

  sessionStorage.removeItem("user");
  localStorage.removeItem("user");

  localStorage.removeItem(AUTH_PERSISTENCE_KEY);
  sessionStorage.removeItem(AUTH_PERSISTENCE_KEY);
};
