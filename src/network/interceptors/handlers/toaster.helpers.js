import { toast } from "react-toastify";

export const openErrorToaster = ({ message }) => {
  toast.error(message, {
    className: "custom-toast custom-toast-error",
    icon: "❌",
  });
};

export const openSuccessToaster = ({ message }) => {
  toast.success(message, {
    className: "custom-toast custom-toast-success",
    icon: "✅",
  });
};

export const openInfoToaster = ({ message }) => {
  toast.info(message, {
    className: "custom-toast custom-toast-info",
    icon: "ℹ️",
  });
};

export const openWarningToaster = ({ message }) => {
  toast.warn(message, {
    className: "custom-toast custom-toast-warning",
    icon: "⚠️",
  });
};