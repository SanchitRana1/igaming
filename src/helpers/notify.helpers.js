import { toast } from 'react-toastify';

/**
 * For displaying the Toast
 *
 * @param {String} type ERROR, SUCCESS, INFO, WARNING
 * @param {String} message message to display
 * @param {String} position position ex - top-center
 * @param {Object} configs custom configs
 */
const notify = (type = 'INFO', message = '', position = 'top-center', configs = {}) => {
  if (!message) {
    return;
  }
  const toastConfig = {
    toastId: message,
    position,
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: false,
    progress: undefined,
    // theme: 'colored',
    ...configs,
  };
  switch (type) {
    case 'ERROR':
      toast.error(message, toastConfig);
      break;
    case 'SUCCESS':
      toast.success(message, toastConfig);
      break;
    case 'INFO':
      toast.info(message, toastConfig);
      break;
    case 'WARNING':
      toast.warn(message, toastConfig);
      break;
    default:
      toast.info(message, toastConfig);
  }
};

export default notify;
