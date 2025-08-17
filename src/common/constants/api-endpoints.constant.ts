import { API_PATH } from "./index";

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_PATH}/auth/login`,
    REFRESH_TOKEN: `${API_PATH}/auth/refresh-token`,
  },

  CHILD_ORGANIZATION: {
    ALL_CHILD_ORG: `${API_PATH}/organization/all-child-org`,
  },
  ONBOARDING_INVITATION: {
    SEND_INVITE_ORG: `${API_PATH}/users/org-invite`,
    SEND_INVITE_CHILD_ORG: `${API_PATH}/users/child-org-invite`,
    SEND_INVITE_USER: `${API_PATH}/users/user-invite`,
  },
  ORGANIZATIONS: {
    SEND_INVITE: `${API_PATH}/users/invite`,
    SIGNUP: `${API_PATH}/users/set-password`,
    SINGLE: `${API_PATH}/organizations/single`,
    ALL: `${API_PATH}/organizations`,
    STATUS_CHANGE: (orgId: React.Key) =>
      `${API_PATH}/organizations/${orgId}/status`,
    CHILDS: (orgId: string) => `${API_PATH}/organizations/${orgId}/childs`,
    EMPLOYE_LIST: `${API_PATH}/users`,
    RE_SEND: (id: string) => `${API_PATH}/users/invite/resend/${id}`,
    RE_VOKE: (id: string) => `${API_PATH}/users/invite/revoke/${id}`,
    CHILD_STATUS_CHANGE: (orgId: string) =>
      `${API_PATH}/organizations/${orgId}/status`,
    EDIT: (ordId: string) => `${API_PATH}/organizations/${ordId}`,
    SINGLE_EDIT: `${API_PATH}/organizations/single`,
  },
  RBAC: {
    USER_PERMISSION: `${API_PATH}/users/permissions`,
    ROLE_PERMISSION: `${API_PATH}/roles/permissions`,
    GET_ROLE_PERMISSION: (id: string) => `${API_PATH}/roles/${id}/permissions`,
    BULK_PERMISSION: (roleId: string) =>
      `${API_PATH}/roles/${roleId}/bulk-permissions`,
  },
  ROLE: {
    ALL: `${API_PATH}/roles`,
    CREATE: `${API_PATH}/roles`,
  },
  USERS: {
    SEND_INVITE: `${API_PATH}/users/user-invite`,
    SEND_BULK_INVITE: `${API_PATH}/users/bulk-invite`,
    INVITE: `${API_PATH}/users/invite`,
    STATUS_UPDATE: (id: string) => `${API_PATH}/users/change-status/${id}`,
    EDIT: (userId: string) => `${API_PATH}/users/${userId}`,
    SINGLE_EDIT: `${API_PATH}/users/single`,
    SEND_RESET_PASSWORD: `${API_PATH}/users/send-reset-password`,
  },
  DEPARTMENTS: {
    ALL: `${API_PATH}/departments`,
    CREATE: `${API_PATH}/departments`,
    SINGLE: (deptId: string) => `${API_PATH}/departments/${deptId}`,
    UPDATE: (deptId: string) => `${API_PATH}/departments/${deptId}`,
    DELETE: (deptId: string) => `${API_PATH}/departments/${deptId}`,
    PATCH_STATUS: (deptId: string) =>
      `${API_PATH}/departments/${deptId}/status`,
  },
  DESIGNATIONS: {
    ALL: `${API_PATH}/designations`,
    CREATE: `${API_PATH}/designations`,
    SINGLE: (desigId: string) => `${API_PATH}/designations/${desigId}`,
    UPDATE: (desigId: string) => `${API_PATH}/designations/${desigId}`,
    DELETE: (desigId: string) => `${API_PATH}/designations/${desigId}`,
    PATCH_STATUS: (desigId: string) =>
      `${API_PATH}/designations/${desigId}/status`,
  },
  SETTING: {
    LEAVE_TYPE: {
      LIST: `${API_PATH}/leave-type`,
      CREATE: `${API_PATH}/leave-type`,
      DETAILS: (leaveTypeId: string) => `${API_PATH}/leave-type/${leaveTypeId}`,
      EDIT: (leaveTypeId: string) => `${API_PATH}/leave-type/${leaveTypeId}`,
      DELETE: (leaveTypeId: string) => `${API_PATH}/leave-type/${leaveTypeId}`,
    },

    HOLIDAY: {
      CREATE: `${API_PATH}/setting/holiday`,
      LIST: `${API_PATH}/setting/holiday`,
      SEND_HOLIDAY_CSV_DATA: `${API_PATH}/setting/add-holiday-csv`,
      DETAILS: (holidayId: string) =>
        `${API_PATH}/setting/holiday/${holidayId}`,
      EDIT: (holidayId: string) => `${API_PATH}/setting/holiday/${holidayId}`,
      DELETE: (holidayId: string) => `${API_PATH}/setting/holiday/${holidayId}`,
    },

    WEEKEND_ADD: `${API_PATH}/setting/weekend`,

    HOLIDAY_DATES_AND_WEEKEND: `${API_PATH}/setting/org-off-day`,
  },
  LEAVE: {
    USER: {
      LEAVE_DETAILS_LIST: `${API_PATH}/leave/details`,
      LEAVE_REQUESTS: `${API_PATH}/leave`,
      LEAVE_REQUESTS_LIST: () => `${API_PATH}/leave`,
      LEAVE_APPLICATIONS_LIST: () => `${API_PATH}/leave/application`,
      LEAVE_REQUESTS_EDIT: (leaveRequestId: string) =>
        `${API_PATH}/leave/${leaveRequestId}`,
      LEAVE_REQUESTS_DELETE: (leaveRequestId: string) =>
        `${API_PATH}/leave/${leaveRequestId}`,
      UPCOMMING_LEAVE_DATE_AND_ORGANIZATION_OFF_DATE: `${API_PATH}/leave/leave-summary`,
      WITHDRAW_REQUEST: (leaveRequestId: string) =>
        `${API_PATH}/leave/leave-withdraw/${leaveRequestId}`,
      WITHDRAW_REQUEST_CANCEL: (leaveId: string) =>
        `${API_PATH}/leave/leave-withdraw-delete/${leaveId}`,
    },
    ADMIN: {
      LEAVE_APPLICATIONS_DETAILS: (leaveId: string) =>
        `${API_PATH}/leave/application/${leaveId}`,
      LEAVE_APPROVE: (leaveId: string) =>
        `${API_PATH}/leave/application/${leaveId}`,
      WITHDRAW_ACCEPT_OR_DECLINE: (leaveId: string) =>
        `${API_PATH}/leave/leave-withdraw-review/${leaveId}`,
      LEAVE_BALANCE_SUMMARY: () =>
        `${API_PATH}/leave/organization-users-Leave-summary`,
    },
    REVIEWER: {
      LEAVE_APPLICATIONS_REVIEW_LIST: () =>
        `${API_PATH}/leave/application-checker`,
      LEAVE_APPLICATIONS_REVIEW: (leaveId: string) =>
        `${API_PATH}/leave/application-checker/${leaveId}`,
    },
    SETTINGS: {
      POST: `${API_PATH}/leave/settings`,
      GET: `${API_PATH}/leave/settings`,
    },
  },
  REVIEW: {
    ALL: `${API_PATH}/foods/reviews`,
    SINGLE: (reviewId: string) => `${API_PATH}/reviews/${reviewId}`,
    UPDATE: (reviewId: string) => `${API_PATH}/reviews/${reviewId}`,
    DELETE: (reviewId: string) => `${API_PATH}/reviews/${reviewId}`,
    PATCH_STATUS: (reviewId: string) =>
      `${API_PATH}/reviews/${reviewId}/status`,
  },
  MENU: {
    ALL: `${API_PATH}/foods/menus`,
    CREATE: `${API_PATH}/foods/menus`,
    SINGLE: (menuId: string) => `${API_PATH}/foods/menus/${menuId}`,
    UPDATE: (menuId: string) => `${API_PATH}/foods/menus/${menuId}`,
    DELETE: (menuId: string) => `${API_PATH}/foods/menus/${menuId}`,
    PATCH_STATUS: (menuId: string) =>
      `${API_PATH}/foods/menus/${menuId}/status`,
    UPDATE_STATUS: `${API_PATH}/foods/update-menu-status`,

    NOTE: {
      NOTE_LIST: () => `${API_PATH}/foods/notes`,
    },
    DETAILS: (day: string) => `${API_PATH}/foods/menu-details?day=${day}`,
    SUBMIT_REVIEW: `${API_PATH}/foods/food-review`,
  },
  FOOD_MANAGEMENT: {
    CALENDAR_STATUS: `${API_PATH}/foods/meal-status`,
    MENU: {
      DETAILS: (date: string) => `${API_PATH}/foods/menu-details?date=${date}`,
    },
    FOOD_REQUEST: `${API_PATH}/foods/food-requests`,
    BULK_FOOD_REQUEST: `${API_PATH}/foods/bulk-food-requests`,

    OVERVIEW: (type: string, year: number, month: number, day: number) =>
      `${API_PATH}/foods/overviews/${type}/${year}/${month}/${day}`,
    OVERVIEW_DATA: (type: string) => `${API_PATH}/foods/overview/${type}`,
    ACTIVE_MENUS: `${API_PATH}/foods/all-menus`,
    SET_MENU: `${API_PATH}/foods/set-menus`,
    SET_MENU_STATUS: `${API_PATH}/foods/set-menu-status`,
    GET_SET_MENU: (date: string) =>
      `${API_PATH}/foods/set-menu-details?date=${date}`,
    SET_DEFAULT_MENU: `${API_PATH}/foods/set-default-menu`,
    SETTINGS: {
      GET_FOOD_SETTINGS: `${API_PATH}/foods/get-food-settings`,
      POST_FOOD_SETTINGS: `${API_PATH}/foods/food-settings`,
      GET_FOOD_PERIOD_STATUS: `${API_PATH}/foods/get-period-status`,
    },
  },
  FILES: {
    UPLOAD: `${API_PATH}/files`,
    GET_URL: (resourceId: string) => `${API_PATH}/files/url/${resourceId}`,
  },
  MODULES: {
    GET_ACTIVE_MODULES: `${API_PATH}/modules`,
    GET_ACCESSBLE_MODULES: `${API_PATH}/modules/access`,
  },
  BILL_MODULE: {
    EXPENSE: {
      CREATE_EXPENSE: `${API_PATH}/bills/expenses`,
      EXPENSES_LIST: `${API_PATH}/bills/expenses/list`,
      EXPENSES_DETAILS: (expenseId: string) =>
        `${API_PATH}/bills/expenses/${expenseId}`,
      DELETE_EXPENSE: (expenseId: string) =>
        `${API_PATH}/bills/expenses/${expenseId}`,
      CREATE_RECURRING_EXPENSE: `${API_PATH}/bills/expenses`,
      RECURRING_EXPENSES_LIST: `${API_PATH}/bills/expenses/recurring-list`,
      RECURRING_EXPENSES_DETAILS: (expenseId: string) =>
        `${API_PATH}/bills/expenses/recurring/${expenseId}`,
    },
    SUPPLIERS: {
      CREATE_SUPPLIER: `${API_PATH}/bills/suppliers`,
      SUPPLIERS_LIST: `${API_PATH}/bills/suppliers/list`,
      UPDATE_SUPPLIER: `${API_PATH}/bills/suppliers`,
      DELETE_SUPPLIER: (supplierId: string) =>
        `${API_PATH}/bills/suppliers/${supplierId}`,
    },
    ACCOUNT: {
      CREATE_ACCOUNT: `${API_PATH}/bills/account`,
      ACCOUNT_LIST: `${API_PATH}/bills/account/list`,
      SINGLE_ACCOUNT: (accountId: string) =>
        `${API_PATH}/bills/account/${accountId}`,
      DELETE_ACCOUNT: (accountId: string) =>
        `${API_PATH}/bills/account/${accountId}`,
      EXPORT_CSV: `${API_PATH}/bills/account/export/csv`,
    },
    GENERAL_BILL: {
      CREATE_BILL: `${API_PATH}/bills`,
      BILLS_LIST: `${API_PATH}/bills/list`,
      UPDATE_BILL: `${API_PATH}/bills`,
      DELETE_BILL: (billNo: string) => `${API_PATH}/bills/${billNo}`,
      PAY_BILL: (billNo: string) => `${API_PATH}/bills/${billNo}/pay-bill`,
      SINGLE_BILL: (billNo: string) => `${API_PATH}/bills/${billNo}`,
    },
  },
};

export const SEARCH_QUERY_PARAMS = {
  PAGE: "page",
  PER_PAGE: "perPage",
  SEARCH: "search",
  FILTER: "filter",
  YEAR: "year",
};
