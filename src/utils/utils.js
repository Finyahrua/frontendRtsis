/* eslint-disable no-unreachable */
//The hasAccess function should be handled accordingly, currently it always returns true
import { asyncThunkCreator, buildCreateSlice } from "@reduxjs/toolkit";
import { isArray, isEqual, isObject, transform } from "lodash";

import * as XLSX from "xlsx";

export const createSliceWithThunks = buildCreateSlice({
  creators: { asyncThunk: asyncThunkCreator },
});

export const getAPIHeaders = (queryParams = null) => {
  const session = JSON.parse(localStorage.getItem("activeSession") || "null");
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",

    ...(session?.token ? { Authorization: `Bearer ${session.token}` } : {}),
  };
  return { headers, params: queryParams, validateStatus: (s) => s < 500 };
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

export function downloadExcel({
  fileName = "export",
  data = [],
  columns = [],
  reportTitle = "",
  exportUser = "",
}) {
  const now = new Date();
  const timestamp = now.toLocaleString();
  const cover = [
    [reportTitle],
    [`Exported by: ${exportUser}`],
    [`Exported at: ${timestamp}`],
    [],
  ];
  const header = columns.map((c) => c.label);
  const rows = data.map((row) => columns.map((c) => row[c.name] ?? ""));
  const sheetData = [...cover, header, ...rows];

  const ws = XLSX.utils.aoa_to_sheet(sheetData);
  ws["!cols"] = columns.map(() => ({ wch: 20 }));

  ws["!merges"] = [
    {
      s: { r: 0, c: 0 },
      e: { r: 0, c: columns.length - 1 },
    },
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Report");
  XLSX.writeFile(wb, `${fileName}.xlsx`);
}

export const formatNumber = (value) => {
  if (value === null || value === undefined || value === "") return "";
  const num = Number(value);
  if (isNaN(num)) return value;
  return num.toLocaleString();
};
