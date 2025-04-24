/* eslint-disable no-unreachable */
//The hasAccess function should be handled accordingly, currently it always returns true
import { asyncThunkCreator, buildCreateSlice } from "@reduxjs/toolkit";
import { isArray, isEqual, isObject, transform } from "lodash";

import * as XLSX from "xlsx";

export const createSliceWithThunks = buildCreateSlice({
  creators: { asyncThunk: asyncThunkCreator },
});

export const getAPIHeaders = (queryParams = null) => {
  const activeSession = localStorage.getItem("activeSession")
    ? JSON.parse(localStorage.getItem("activeSession"))
    : null;

  return {
    headers: {
      Authorization: `Bearer ${activeSession?.TOKEN}`,
      "Content-Type": "application/json",
      Accept: "application/json",
      // language: localStorage.getItem("currentLanguage"),
    },
    params: queryParams,
    validateStatus: (status) => {
      return status < 500;
    },
  };
};

export const hasAccess = ({ type, resource }) => {
  return true;
  try {
    //* get user resources
    let isTrue = false;
    let resourcesArray = [];
    let { RESOURCES } = JSON.parse(localStorage.getItem("activeSession"));

    if (RESOURCES) {
      resourcesArray = [...RESOURCES];
    }

    resourcesArray.push({
      RESOURCE_ID: 0,
      RESOURCE_NAME: "Dashboard",
      URL: "/dashboard",
    });

    if (resourcesArray) {
      let param = type === "path" ? "URL" : "RESOURCE_NAME";
      for (let index = 0; index <= resourcesArray.length; index++) {
        let arrayResource = resourcesArray[index];
        if (
          arrayResource?.[`${param}`]?.toLowerCase().trim() ===
          resource?.toLowerCase().trim()
        ) {
          isTrue = true;
        }
      }
    }

    return isTrue;
  } catch (err) {
    return false;
  }
};

export const getObjectDifference = async (origObj, newObj) => {
  const changes = (newObj, origObj) => {
    let arrayIndexCounter = 0;
    return transform(newObj, function (result, value, key) {
      if (!isEqual(value, origObj[key])) {
        let resultKey = isArray(origObj) ? arrayIndexCounter++ : key;
        result[resultKey] =
          isObject(value) && isObject(origObj[key])
            ? changes(value, origObj[key])
            : value;
      }
    });
  };
  return changes(newObj, origObj);
};


/**
 * Build and save an Excel file immediately.
 *
 * @param {string} fileName – base name (no `.xlsx`)
 * @param {Array<Object>} data – your rows
 * @param {Array<{ name: string, label: string }>} columns
 */
export function downloadExcel({
  fileName = "export",
  data = [],
  columns = [],
}) {
  // 1. Build a 2D array: first row = headers, then each data row
  const sheetData = [
    columns.map((c) => c.label),
    ...data.map((row) => columns.map((c) => row[c.name] ?? "")),
  ];

  // 2. Make a worksheet & set default column width
  const ws = XLSX.utils.aoa_to_sheet(sheetData);
  ws["!cols"] = columns.map(() => ({ wch: 20 }));

  // 3. Create a workbook & append
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

  // 4. Trigger download
  XLSX.writeFile(wb, `${fileName}.xlsx`);
}
