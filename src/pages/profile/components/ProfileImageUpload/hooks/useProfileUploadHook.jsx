import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { openWarningToaster } from '../../../../../network/interceptors/handlers/toaster.helpers';
import { deleteProfilePicStart, uploadProfilePicStart } from '../../../../../redux-saga/profile/profile.redux';

const useProfileUploadHook = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { userData, userLoader, profilePicLoader, profilePicData } = useSelector((state) => state.profile);

  const [imagePreview, setImagePreview] = useState(null); // Store single image preview

  const handleFileChange = (event) => {
    const file = event.target.files[0]; // Only allow single file upload
    if (!file) return;

    const fileExtension = file.name.split('.').pop();
    const allowedExtensions = ['jpg', 'jpeg', 'png'];
    const maxSize = 2097152; // 2MB in bytes

    if (!allowedExtensions.includes(fileExtension.toLowerCase())) {
      openWarningToaster({ message: t('fileAllowedFormat', { files: 'PNG, JPEG, JPG' }) });
      return;
    }

    if (file.size > maxSize) {
      openWarningToaster({ message: t('fileAllowedSize', { fileSize: '2 MB' }) });
      return;
    }
    const imageUrl = URL.createObjectURL(file);
    setImagePreview(imageUrl);

    const formData = new FormData();
    formData.append('image', file);
    dispatch(uploadProfilePicStart(formData));
  };
  useMemo(() => setImagePreview(profilePicData?.profileImage || userData?.profileImage), [userData, profilePicData]);
  const removeProfilePic = () => {
    dispatch(deleteProfilePicStart());
  };
  return {
    handleFileChange,
    imagePreview,
    userData,
    t,
    profilePicLoader: profilePicLoader || (userLoader && !userData),
    removeProfilePic,
  };
};

export default useProfileUploadHook;
