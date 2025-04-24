/* eslint-disable react-hooks/exhaustive-deps */
import IconView from "@mui/icons-material/RemoveRedEye";
import React, { useState } from "react";
import AppDataTable from "../../components/appDataTable/appDataTable";
import ReportDialog from "./ReportDialog";

function ReportsList() {
  const [listReports, setListReports] = useState([]);
  const [isOpenReportDialog, setIsOpenReportDialog] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);

  const columns = [
    {
      name: "reportName",
      label: "Report Name",
    },
  ];

  return (
    <>
      {(listReports || []).length > 0 && (
        <AppDataTable
          id="reports-list"
          action={[
            {
              action: "View",
              onClick: (item) => {
                setSelectedReport(item?.reportName);
                setIsOpenReportDialog(true);
              },
            },
          ]}
          actionIcon={<IconView color="primary" />}
          columns={columns}
          data={listReports}
          emptyMessage="No reports found."
          rowsPerPageOptions={[50, 100]}
          downloadFileName="iCBS-CPS Reports"
        />
      )}

      {isOpenReportDialog && selectedReport !== null && (
        <ReportDialog
          open={isOpenReportDialog}
          reportName={selectedReport}
          handleClose={() => {
            setSelectedReport(null);
            setIsOpenReportDialog(false);
          }}
        />
      )}
    </>
  );
}

export default ReportsList;
