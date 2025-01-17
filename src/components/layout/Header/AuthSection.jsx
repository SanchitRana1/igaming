import React from "react";
import "./HeaderStyle.scss";
import CustomButton from "../Common_UI/CustomButton/CustomButton";

const AuthSection = () => (
    <div className="auth-btn-box">
      <CustomButton>Login</CustomButton>
      <CustomButton buttonType="primary">Register</CustomButton>
    </div>
  );

export default AuthSection;
