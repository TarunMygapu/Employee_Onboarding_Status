import React from "react";
// import styles from "./EmployeeImageWithLeftInfo.module.css"; // Uncomment when CSS file is created
import emp_image from "../../assets/EmployeeProfilecard/emp_image.jpg";
import gendericon from "../../assets/EmployeeProfilecard/Gendericon.svg";
import phoneIcon from "../../assets/EmployeeProfilecard/phoneIcon.svg";
import dotsIcon from "../../assets/EmployeeProfilecard/dotsicon.svg";

const EmployeeImageWithLeftInfo = () => {
    return (
      <div>
        {/* Styles will be added when CSS module is created */}
        <figure>
          <img
            src={emp_image}
            alt="Employee"
          />
        </figure>
  
        <div>
          <p>Employee ID:<br /><span>HYD 253487918</span></p>
          <h3>Suresh Raina</h3>
  
          <div>
            <span>
              <img src={gendericon} alt="Gender icon" /> Male
            </span>
            <span>• 32 Yrs</span>
            <span>• Single</span>
          </div>
  
          <div>
            <button>Software Engineer</button>
              <img src={phoneIcon} alt="Phone" />
              <img src={dotsIcon} alt="More options" />
          </div>
        </div>
      </div>
    );
  };
  
  export default EmployeeImageWithLeftInfo;
  