export const setToken = (token) => {
  const expiryTime = new Date().getTime() + Number(import.meta.env.VITE_TOKEN_EXPIRY_TIME);
  const data = { token, expiryTime };
  localStorage.setItem("auth", JSON.stringify(data));
};

export const getToken = () => {
  const data = JSON.parse(localStorage.getItem("auth"));
  if (!data) return null;

  if (new Date().getTime() > data.expiryTime) {
    localStorage.removeItem("auth");
    return null;
  }

  return data.token;
};

export const clearToken = () => {
  localStorage.removeItem("auth");
};
