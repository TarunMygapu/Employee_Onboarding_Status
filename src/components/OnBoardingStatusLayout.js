import React, { useState, useRef, useEffect } from "react";
import styles from "./OnBoardingStatusLayout.module.css";
import leftarrow from "../assets/onboarding_status_table/leftarrow.svg";
import filtericon from "../assets/onboarding_status_table/filtericon.svg";
import SearchBox from "../widgets/Searchbox";
import { searchicon } from "../assets/onboarding_status_table/searchicon";
import OnBoardingStatusTable from "./OnBoardingStatusTable";

const OnBoardingStatusLayout = () => {
  const [searchValue, setSearchValue] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(""); // no default
  const [activeTab, setActiveTab] = useState("onboarding"); // "onboarding" or "skillTest"

  const filterRef = useRef(null);

  // Close filter when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setShowFilter(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleStatusChange = (status) => {
    setSelectedStatus(status === selectedStatus ? "" : status); // toggle same status off
    setShowFilter(false);
  };

  const handleClearFilter = () => {
    setSelectedStatus("");
  };

  const handleSearchChange = (newValue) => setSearchValue(newValue);

  return (
    <div className={styles.container}>
      {/* 🔹 Header Section */}
      <figure className={styles.header}>
        <img src={leftarrow} alt="Back" className={styles.arrowIcon} />
        <figcaption>Onboarding Status</figcaption>
      </figure>

      {/* 🔹 Segmented Control */}
      <div className={styles.segmentedControl}>
        <button
          className={`${styles.segment} ${activeTab === "onboarding" ? styles.active : ""}`}
          onClick={() => setActiveTab("onboarding")}
        >
          Onboarding Status
        </button>
        <button
          className={`${styles.segment} ${activeTab === "skillTest" ? styles.active : ""}`}
          onClick={() => setActiveTab("skillTest")}
        >
          Skill Test Approval
        </button>
      </div>

      {/* 🔹 Search & Filter Row */}
      <div className={styles.filterRow}>
        {/* Left: Capsule Badge (with placeholder div for consistent spacing) */}
        <div>
  {selectedStatus && (
    <div
      className={`${styles.filterBadge} ${
        selectedStatus === "Completed"
          ? styles.completedBadge
          : selectedStatus === "Incomplete"
          ? styles.incompleteBadge
          : selectedStatus === "Pending At D.O"
          ? styles.pendingBadge
          : styles.allBadge
      }`}
    >
      <span className={styles.closeIcon} onClick={handleClearFilter}>
        ×
      </span>
      {selectedStatus}
    </div>
  )}
</div>

        {/* Right: Searchbox and Status Filter */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div className={styles.searchWrapper}>
            <SearchBox
              searchicon={searchicon}
              placeholder="Search for anything"
              width="320px"
              onValueChange={handleSearchChange}
            />
          </div>

          {/* 🔹 Filter Button */}
          <figure
            className={styles.filterFigure}
            onClick={() => setShowFilter((prev) => !prev)}
            ref={filterRef}
          >
            <img src={filtericon} alt="Filter" className={styles.filterIcon} />
            <figcaption>Status</figcaption>

            {/* 🔴 red dot visible only when filtered */}
            {selectedStatus && <span className={styles.redDot}></span>}

            {showFilter && (
              <div className={styles.filterPopup}>
                <h4>Employee Status</h4>
                {["All", "Completed", "Incomplete", "Pending At D.O"].map((status) => (
                  <label key={status} className={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={selectedStatus === status}
                      onChange={() => handleStatusChange(status)}
                    />
                    {status}
                  </label>
                ))}
              </div>
            )}
          </figure>
        </div>
      </div>

      {/* Table Section */}
      <OnBoardingStatusTable selectedStatus={selectedStatus} />
    </div>
  );
};

export default OnBoardingStatusLayout;