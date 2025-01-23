/* eslint-disable computed-property-spacing */
/* eslint-disable array-bracket-spacing */
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateUserDataStart } from '../../../../redux-saga/user/user.redux';
import { validateUsername } from '../../../../utils/formValidation';

const useAppearanceUpdate = (t) => {
  const { userData: userInfo, loading, updateUserInfoLoading } = useSelector((state) => state.user);
  const [isReadOnly, setIsReadOnly] = useState(true);
  const [isDataChanged, setIsDataChanged] = useState(false);
  const dispatch = useDispatch();

  const [userDataError, setUserDataError] = useState({
    username: '',
  });
  const [userData, setUserData] = useState({
    username: '',
    privateProfile: false,
  });
  // const isDataChanged = !(
  //   userData?.privateProfile === userInfo?.isPrivate && userData?.username === userInfo?.username
  // );

  useEffect(() => {
    setIsDataChanged(
      loading ? false : userData?.privateProfile !== userInfo?.isPrivate || userData?.username !== userInfo?.username
    );
  }, [userData?.username, userData?.privateProfile, userInfo?.isPrivate, userInfo?.username, loading]);

  useEffect(() => {
    if (userInfo) {
      setUserData({
        username: userInfo.username,
        privateProfile: userInfo.isPrivate,
      });
    }
  }, [userInfo]);

  const handleEditClick = () => {
    setIsReadOnly((current) => !current);
  };

  const handleSaveClick = () => {
    const fieldsError = {};
    let isError = false;
    if (!userData.username || userDataError.username || !validateUsername(userData.username)) {
      isError = true;
      fieldsError.username = t('COMMON.MIN_MAX_LENGTH_ERRROR');
    }
    if (isError) {
      setUserDataError({ username: '', ...fieldsError });
    } else {
      dispatch(
        updateUserDataStart({
          isPrivate: userData.privateProfile,
          username: userData.username,
        })
      );
      setIsReadOnly(true);
    }
  };

  const handleUserInputChange = (e) => {
    const { id, value, checked } = e.target;
    const userValue = id === 'privateProfile' ? checked : value;
    let error = '';
    setUserData((current) => ({
      ...current,
      [id]: userValue,
    }));

    if (id !== 'username') {
      if (!validateUsername(userValue)) {
        error = t('COMMON.MIN_MAX_LENGTH_ERRROR');
      }
    }
    setUserDataError((current) => ({
      ...current,
      [id]: error,
    }));
  };
  return {
    userData,
    loading,
    updateUserInfoLoading,
    userDataError,
    isReadOnly,
    isDataChanged,
    handleUserInputChange,
    handleEditClick,
    handleSaveClick,
  };
};

export default useAppearanceUpdate;
