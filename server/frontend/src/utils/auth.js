export const login = ({ username, password }) => {
  if (username === "vighnesh" && password === "vighneshmishra") {
    localStorage.setItem("loggedIn", "true");
    return true;
  }
  return false;
};

export const logout = () => {
  localStorage.removeItem("loggedIn");
};

export const isLoggedIn = () => localStorage.getItem("loggedIn") === "true";
