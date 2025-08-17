export const INVITE_FIELDS = {
  FULL_NAME: "name",
  EMAIL: "email",
  ORGANIZATION_NAME: "organizationName",
  VALIDITY: "validity",
  INDUSTRY_TYPE: "industryType",
  ROLE: "role",
  DEPARTMENT: "department",
  DESIGNATION: "designation",
  PASSWORD: "password",
  CONFIRM_PASSWORD: "confirmPassword",
  DOMAIN: "domain",
  MODULE: "module",
};
export const FROM_NAMES = {
  CHILD_ORG_INVITE: "ChildOrgInvite",
  USER_INVITE: "userInvitation",
  ORG_INVITE: "orgInvite",
  CREATE_DEPARTMENT: "createDepartment",
  CREATE_DESIGNATION: "createDesignation",
  CREATE_MENU: "createMenu",
  EDIT_MENU: "editMenu",
  CREATE_ROLE: "createRole",
  FILTER_DEPARTMENTS: "filterDepartments",
  FILTER_DESIGNATIONS: "filterDesignations",
  CHANGE_PERMISSION_STATUS: "changePermissionStatus",
  ADD_MENU_EMPLOYEE: "addMenuEmployee",
  ADD_MENU_GUEST: "addMenuGuest",
  EDIT_ORGANIZATION: "editOrganization",
  VERIFY_EMAIL_FORM: "verifyTokenSetPassword",
  FOOD_SETTINGS_FORM: "fodsettings",
  LEAVE_SETTINGS_FORM: "leaveSettings",
  EDIT_EMPLOYEE: "editEmployee",
};

export const InvitationType = {
  ORGANIZATION: "ORGANIZATION.INVITATION",
  CHILD_ORGANIZATION: "ORGANIZATION.CHILD_INVITATION",
  USER: "USER.INVITATION",
};

export const EDIT_TYPE = {
  ORGANIZATION: "ORGANIZATION.EDIT",
  CHILD_ORGANIZATION: "CHILD_ORGANIZATION.EDIT",
};

// ISetPasswordInput
export const FORM_NAME = {
  VERIFY_EMAIL_FORM: "verifyTokenSetPassword",
};

export const CREATE_DEPARTMENT_FIELDS = {
  DEPARTMENT_NAME: "departmentName",
};

export const CREATE_ROLE_FIELDS = {
  NAME: "name",
  DETAILS: "details",
};

export const CREATE_DESIGNATION_FIELDS = {
  NAME: "name",
  LEVEL: "level",
  DETAILS: "details",
};

export const SIZE_OPTIONS = ["sm", "lg", "md"] as const;
export const CREATE_MENU_FIELDS = {
  NAME: "menuName",
  CATEGORY: "category",
  MAIN_ITEM: "mainItem",
  PRIMARY_ITEM: "primaryItem",
  SECONDARY_ITEM: "secondaryItem",
  MENU_DAYS: "menuDays",
  ITEM_DETAILS: "itemDetails",
};

export const DOMAIN = {
  PATTERN: /^[^\s@]+$/,
  NAME: (domain: string) => `@${domain}.com`,
  REPLACE: "{domain}",
};
