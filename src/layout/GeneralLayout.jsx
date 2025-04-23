import React from "react";

const GeneralLayout = ({ children }) => {
  return (
    <>
      <div className="general-container">
        <main>{children}</main>
      </div>
    </>
  );
};

export default GeneralLayout;
