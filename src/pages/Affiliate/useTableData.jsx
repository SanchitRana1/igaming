/* eslint-disable array-bracket-spacing */
/* eslint-disable computed-property-spacing */
/* eslint-disable template-curly-spacing */
import { useSelector } from 'react-redux';

const useTableData = () => {
  const {
    fetchCodesLoading,
    fetchUsersLoading,
    refferedUsers,
    codes,
    createCodeSuccess,
    referralReport,
    fetchReferralReportLoading,
    claimSuccess,
    claimLoading,
  } = useSelector((state) => state.affiliate);
  const userData = useSelector((state) => state.user.userData);

  return {
    fetchCodesLoading,
    fetchUsersLoading,
    refferedUsers,
    codes,
    userData,
    createCodeSuccess,
    referralReport,
    fetchReferralReportLoading,
    claimSuccess,
    claimLoading,
  };
};

export default useTableData;
