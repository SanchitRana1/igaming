import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ToasterWrapper from "./style";

const ToastWrapper = () => {
  console.log();
  
  return (
    <ToasterWrapper>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        toastClassName="custom-toast"
      />
    </ToasterWrapper>
  );
};

export default ToastWrapper;