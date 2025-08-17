import { NUMERIC_NUMBER } from "./magic-number.constant";

export const FILE_UPLOAD_PROPS = {
  NAME: "file",
  FORM_DATA: {
    FILES: "files",
    FILES_ID: "filesId",
    TYPES: "types",
    RESIZE: "resize",
    RESOURCE_IDS: "resource_ids",
    ACL: "acl",
    DELETE_EXISTING: "delete_existing",
  },
};

export const FILE_EXTENSION = {
  PDF: "pdf",
};

export const MAX_FILE_SIZE = NUMERIC_NUMBER.TEN * 1024 * 1024; // file size 10MB

export const FILE_UPLOAD_PROPS_DATA_VALUES = {
  TYPES: "leaveDoc",
  TYPES_SUPPLIER: "supplierDoc",
  TYPES_CASH_EXPENSE: "cashExpenseDoc",
  ACL: "private",
  DELETE_EXISTING: "false",
};

export const EMPLOYEE_INVITE_TEMPLATE_ID =
  "d0a3499e-9e17-4712-abaa-c0071036c7aa";
export const HOLIDAY_UPLOAD_TEMPLATE_ID =
  "83c1cbed-ba6b-46d3-82c6-a0020db347e3";
