import React from "react";
import "./Layout.css";

const Layout = ({ children }) => {
  return (
    <div className="whole_container">
      <div className="header"></div>
      <aside></aside>
      <div className="main_content">{children}</div>
    </div>
  );
};

export default Layout;

