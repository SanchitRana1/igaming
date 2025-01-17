import React from "react";
import "./InnerContainerStyle.scss";

const InnerContainer = ({ className, children }) => <div className={`inner-container ${className}`}>{children}</div>;

export default InnerContainer;
