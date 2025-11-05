import React from "react";
// import Styles from "./Employee_profile_card.module.css"; // Uncomment when CSS file is created
import EmployeeImageWithLeftInfo from "./EmployeeImageWithLeftInfo";

const EmployeeProfileCard = () => {
    return(
        <div>
            {/* Styles will be added when CSS module is created */}
            <EmployeeImageWithLeftInfo/>
            {/* <EmployeeProfileMiddle/> Uncomment when component is created */}
        </div>
    );
}
export default EmployeeProfileCard;
