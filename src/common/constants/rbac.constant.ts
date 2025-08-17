export const USER_SYSTEM_ROLES = {
  SAAS_ADMIN: "SaasAdmin",
  ADMIN: "Admin",
};

export const SYSTEM_ROLE_IDS = {
  [USER_SYSTEM_ROLES.SAAS_ADMIN]: "00f97887-c0cb-4bb4-91ee-44338fe586d8",
  [USER_SYSTEM_ROLES.ADMIN]: "2c6fe806-082a-450f-8f05-40e845bfb77c",
};

export const PERMISSIONS = {
  PUBLIC: "public",
  // Roles
  ROOT_ROLE_CREATE: "root.role.create",
  ROOT_ROLE_LIST: "root.role.list",
  ROOT_ROLE_UPDATE: "root.role.update",
  ROOT_ROLE_DELETE: "root.role.delete",
  ROOT_ROLE_PERMISSION_UPDATE: "root.role.permission.update",

  // Users
  ROOT_USER_INVITE: "root.user.invite",
  ROOT_USER_LIST: "root.user.list",
  ROOT_USER_DETAILS: "root.user.details",
  ROOT_USER_UPDATE: "root.user.update",
  ROOT_USER_DELETE: "root.user.delete",

  // Parent Organizations
  ROOT_ORGANIZATION_INVITE: "root.organization.invite",
  ROOT_ORGANIZATION_LIST: "root.organization.list",
  ROOT_ORGANIZATION_DETAILS: "root.organization.details",
  ROOT_ORGANIZATION_UPDATE: "root.organization.update",
  ROOT_ORGANIZATION_DELETE: "root.organization.delete",

  // Child Organizations
  ROOT_CHILD_ORGANIZATION_INVITE: "root.child.organization.invite",
  ROOT_CHILD_ORGANIZATION_LIST: "root.child.organization.list",
  ROOT_CHILD_ORGANIZATION_DETAILS: "root.child.organization.details",
  ROOT_CHILD_ORGANIZATION_UPDATE: "root.child.organization.update",
  ROOT_CHILD_ORGANIZATION_DELETE: "root.child.organization.delete",

  // Departments
  ROOT_DEPARTMENT_CREATE: "root.department.create",
  ROOT_DEPARTMENT_LIST: "root.department.list",
  ROOT_DEPARTMENT_UPDATE: "root.department.update",
  ROOT_DEPARTMENT_DELETE: "root.department.delete",

  // Designations
  ROOT_DESIGNATION_CREATE: "root.designation.create",
  ROOT_DESIGNATION_LIST: "root.designation.list",
  ROOT_DESIGNATION_UPDATE: "root.designation.update",
  ROOT_DESIGNATION_DELETE: "root.designation.delete",

  // Food Module
  ROOT_FOOD_OVERVIEW: "root.food.overview",

  // Menus
  ROOT_FOOD_MENU_CREATE: "root.food.menu.create",
  ROOT_FOOD_MENU_LIST: "root.food.menu.list",
  ROOT_FOOD_MENU_UPDATE: "root.food.menu.update",
  ROOT_FOOD_MENU_DETAILS: "root.food.menu.details",
  ROOT_FOOD_MENU_CALENDAR: "root.food.menu.calendar",

  // Food Requests
  ROOT_FOOD_REQUEST_CREATE: "root.food.request.create",
  ROOT_FOOD_REQUEST_LIST: "root.food.request.list",
  ROOT_FOOD_REQUEST_UPDATE: "root.food.request.update",
  ROOT_FOOD_REQUEST_DETAILS: "root.food.request.details",
  ROOT_FOOD_REQUEST_CALENDAR: "root.food.request.calendar",

  // Food Reviews
  ROOT_FOOD_REVIEW_CREATE: "root.food.review.create",
  ROOT_FOOD_REVIEW_LIST: "root.food.review.list",

  // Food Notes
  ROOT_FOOD_NOTE_CREATE: "root.food.note.create",
  ROOT_FOOD_NOTE_LIST: "root.food.note.list",

  // Food Settings
  ROOT_FOOD_SETTINGS_CREATE: "root.food.settings.create",
  ROOT_FOOD_SETTINGS_LIST: "root.food.settings.list",

  // Leave Types
  ROOT_LEAVE_TYPE_CREATE: "root.leave.type.create",
  ROOT_LEAVE_TYPE_UPDATE: "root.leave.type.update",
  ROOT_LEAVE_TYPE_LIST: "root.leave.type.list",
  ROOT_LEAVE_TYPE_DELETE: "root.leave.type.delete",

  // Holidays
  ROOT_HOLIDAY_CREATE: "root.holiday.create",
  ROOT_HOLIDAY_UPDATE: "root.holiday.update",
  ROOT_HOLIDAY_LIST: "root.holiday.list",
  ROOT_HOLIDAY_DELETE: "root.holiday.delete",

  // Leave Requests
  ROOT_LEAVE_REQUEST_CREATE: "root.leave.request.create",
  ROOT_LEAVE_REQUEST_UPDATE: "root.leave.request.update",
  ROOT_LEAVE_REQUEST_LIST: "root.leave.request.list",
  ROOT_LEAVE_REQUEST_DELETE: "root.leave.request.delete",

  // Leave Applications
  ROOT_LEAVE_APPLICATION_UPDATE: "root.leave.application.update",
  ROOT_LEAVE_APPLICATION_LIST: "root.leave.application.list",
  ROOT_LEAVE_APPLICATION_DETAILS: "root.leave.application.details",

  // Leave Review Applications
  ROOT_LEAVE_REVIEW_APPLICATION_UPDATE: "root.leave.review.application.update",
  ROOT_LEAVE_REVIEW_APPLICATION_LIST: "root.leave.review.application.list",
  ROOT_LEAVE_REVIEW_APPLICATION_DETAILS:
    "root.leave.review.application.details",
  ROOT_LEAVE_BALANCE: "root.leave.balance",

  // Leave Settings
  ROOT_LEAVE_SETTINGS_CREATE: "root.leave.settings.create",
  ROOT_LEAVE_SETTINGS_LIST: "root.leave.settings.list",
};
