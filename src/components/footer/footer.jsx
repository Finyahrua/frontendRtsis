import React from "react";
import "./footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="footer">
      &copy; {currentYear}{" "}
      <span style={{ color: "#dab567" }}>Bank of Tanzania</span>, All rights
      reserved
    </div>
  );
};

export default Footer;
