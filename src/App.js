import React from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import OnBoardingStatusContainer from "./container/OnBoardingStatusContainer";
import NewEmployeeOnboarding from "./pages/NewEmployeeOnboarding";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<OnBoardingStatusContainer />} />
        <Route path="/new_employee_onboarding" element={<NewEmployeeOnboarding />} />
      </Routes>
    </Router>
  );
}

export default App;
