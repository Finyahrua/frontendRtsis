/**
 * @author Finyahrua A. John
 * @date 2025-04-24
 * @location Dodoma, Tanzania
 * @description This file contains the API service configurations for the application.
 */

export const SERVICES_BASE_URL =
  import.meta.env.VITE_BASE_URL || "http://172.16.26.21";
export const ADMIN_SERVICE_URL =
  import.meta.env.VITE_ADMIN_SERVICE_URL || `${SERVICES_BASE_URL}:7070`;

export const WORKFLOW_SERVICE_URL =
  import.meta.env.VITE_WORKFLOW_SERVICE_URL || `https://ids.bot.go.tz:3030`;

export const NOTIFICATION_SERVICE_URL =
  import.meta.env.VITE_NOTIFICATION_SERVICE_URL ||
  `https://notification.bot.go.tz`;

export const BDSS_SERVICE_URL =
  import.meta.env.VITE_BDSS_SERVICE_URL || `https://dss-uat.bot.go.tz:8060`;

export const dateFormat = "DD-MMM-YYYY";
export const dateFormatWithTime = "DD-MMM-YYYY HH:mm:ss";
export const oracleDateFormat = "DD-MMM-YYYY hh:mm:ss A";
