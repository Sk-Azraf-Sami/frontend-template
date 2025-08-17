export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const API_PATH = import.meta.env.VITE_API_BASE_URL;

export const APP_ENVIRONMENT = {
  IS_RELEASE: import.meta.env.VITE_ENV === "release",
  IS_PRE_RELEASE: import.meta.env.VITE_ENV === "pre-release",
  IS_DEVELOPMENT: import.meta.env.VITE_ENV === "development",
};

export const RBAC_STATUS = import.meta.env.VITE_RBAC_STATUS;
export const RBAC = { ACTIVE: "active", INACTIVE: "inactive" };
