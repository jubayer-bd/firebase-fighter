import React from "react";

const MainContainer = ({ className, children }) => {
  return <div className={`${className} container mx-auto`}>{children}</div>;
};

export default MainContainer;
