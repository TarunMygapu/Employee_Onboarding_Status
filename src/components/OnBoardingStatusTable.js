import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./OnBoardingStatusTable.module.css";
import rightarrow from "../assets/onboarding_status_table/rightarrow.svg";
import uparrow from "../assets/onboarding_status_table/uparrow.svg";
import downarrow from "../assets/onboarding_status_table/downarrow.svg";

const OnBoardingStatusTable = ({ selectedStatus }) => {
  const [pageIndex, setPageIndex] = useState(0);
  const navigate = useNavigate();

  const employeeTemplates = [
    { name: "Surya", empNo: "HYD6123871", tempPayroll: "TEMP1978612", joinDate: "28 June 2025", leftDate: "28 June 2025", city: "Hyderabad", campus: "Campus 1", gender: "Male", remarks: "No Remarks", joiningStatus: "no remarks", status: "Incomplete" },
    { name: "Vijay", empNo: "HYD263287", tempPayroll: "TEMP8139711", joinDate: "14 March 2023", leftDate: "28 June 2025", city: "Hyderabad", campus: "Campus 1", joiningStatus: "no remarks", gender: "Female", remarks: "no remarks", status: "Completed" }
  ];

  const data = [];
  const repeatCount = 7; // Number of times to repeat the pair
  
  for (let i = 0; i < repeatCount; i++) {
    employeeTemplates.forEach(template => {
      data.push({ ...template });
    });
  }

  const pageSize = 12;
  let filteredData = data;
  if (selectedStatus && selectedStatus !== "All") {
    filteredData = data.filter(row => row.status === selectedStatus);
  }
  const total = filteredData.length;
  const totalPages = Math.max(Math.ceil(total / pageSize), 1);

  // Clamp page index if total changes
  useEffect(() => {
    const maxPage = Math.max(totalPages - 1, 0);
    if (pageIndex > maxPage) setPageIndex(maxPage);
  }, [totalPages, pageIndex]);

  const start = pageIndex * pageSize;
  const end = start + pageSize;

  // pagination disabled states
  const prevDisabled = pageIndex === 0;
  const nextDisabled = pageIndex + 1 >= totalPages;

  const pagedData = filteredData.slice(start, end);

  return (
    <div className={styles.tableWrapper}>
      <div className={styles.tableContainer}> 
        <table className={styles.table}>
          <thead>
  <tr>
    {[
      "EMPLOYEE NAME",
      "EMPLOYEE NUMBER",
      "TEMP PAYROLL",
      "JOIN DATE",
      "LEFT DATE",
      "CITY",
      "CAMPUS",
      "GENDER",
      "REMARKS",
      "JOINING STATUS",
      "STATUS",
    ].map((header, index) => (
      <th key={index}>
  <div className={styles.sortableHeader}>
    <span>{header}</span>
    <div className={styles.sortIcons}>
      <img src={uparrow} alt="Sort Up" className={styles.arrowUp} />
      <img src={downarrow} alt="Sort Down" className={styles.arrowDown} />
    </div>
  </div>
</th>
    ))}
    <th></th>
  </tr>
</thead>

          <tbody>
            {pagedData.map((row, index) => (
              <tr key={index}>
                <td>{row.name}</td>
                <td>{row.empNo}</td>
                <td>{row.tempPayroll}</td>
                <td>{row.joinDate}</td>
                <td>{row.leftDate}</td>
                <td>{row.city}</td>
                <td>{row.campus}</td>
                <td>{row.gender}</td>
                <td>{row.remarks}</td>
                <td>{row.joiningStatus}</td>
                <td>
                  <span className={`${styles.statusBadge} ${
                    row.status === "Completed" ? styles.statusCompleted :
                    row.status === "Incomplete" ? styles.statusIncomplete :
                    row.status === "Pending At D.O" ? styles.statusPending :
                    ""
                  }`}>
                    {row.status}
                  </span>
                </td>
                <td>
                  <img 
                    src={rightarrow} 
                    alt="Arrow" 
                    className={styles.arrowIcon} 
                    onClick={() => navigate("/new_employee_onboarding")}
                    style={{ cursor: "pointer" }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 🔹 Pagination Section */}
      <div className={styles.pagination}>
        <span className={styles.paginationText}>
          Showing{" "}
          <strong>
            {total === 0 ? 0 : start + 1} to {Math.min(end, total)}
          </strong>{" "}
          of <strong>{total}</strong> Entries
        </span>

        <div className={styles.paginationRight}>
          <span className={styles.paginationInfo}>
            Page {total === 0 ? 0 : pageIndex + 1} of {totalPages}
          </span>

          <div className={styles.paginationButtons}>
            <button
              type="button"
              onClick={() => setPageIndex((prev) => Math.max(prev - 1, 0))}
              disabled={prevDisabled}
              className={`${styles.prevBtn} ${prevDisabled ? styles.btnDisabled : ""}`}
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() =>
                setPageIndex((prev) =>
                  prev + 1 < totalPages ? prev + 1 : prev
                )
              }
              disabled={nextDisabled}
              className={`${styles.nextBtn} ${nextDisabled ? styles.btnDisabled : ""}`}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnBoardingStatusTable;