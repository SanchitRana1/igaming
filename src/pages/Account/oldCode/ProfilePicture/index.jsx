/* eslint-disable computed-property-spacing */
/* eslint-disable array-bracket-spacing */
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@mui/material';
import i18next from 'i18next';
import { updateUserProfilePictureStart } from '../../../../redux-saga/user/user.redux';
import { CustomUploadFIleWrapper } from '../../../../components/common-ui/CustomUploadFIle/style';
import { VisuallyHiddenInput } from '../style';
import { ACCEPTED_LIVE_CHAT_FILE_FORMATS, MAX_PROFILE_IMAGE_SIZE } from '../../../../constants';
import notify from '../../../../helpers/notify.helpers';

const ProfilePicture = () => {
  const { userData, loading } = useSelector((state) => state.user);
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const [image, setImage] = useState('/assets/images/stock-images/profile-placeholder.svg');

  useEffect(() => {
    if (userData?.imageUrl && !loading) {
      setImage(userData?.imageUrl);
    }
  }, [userData, loading]);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    const reader = new FileReader();
    if (file?.size > MAX_PROFILE_IMAGE_SIZE) {
      notify('ERROR', t('PROFILE.MAX_FILE_SIZE_ERROR'));
      return;
    }

    if (file) {
      reader.readAsDataURL(file);
    }
    reader.onloadend = () => {
      setImage(reader.result);
      const formData = new FormData();
      formData.append('image', file);
      dispatch(updateUserProfilePictureStart(formData));
    };
  };

  return (
    <CustomUploadFIleWrapper>
      <Box className="upload-file-wrap">
        <Box className="upload-file-label" component="label">
          {pathname === '/account/rewards' ? (
            <img src={userData?.tierCategory?.tierImage} className="upload-img" alt="" />
          ) : (
            <>
              <VisuallyHiddenInput
                type="file"
                accept={ACCEPTED_LIVE_CHAT_FILE_FORMATS.join(',')}
                onChange={handleImageChange}
              />
              <img src={image} className="upload-img" alt="" />
            </>
          )}
        </Box>
      </Box>
      {userData?.tier && pathname === '/account/rewards' ? (
        <Typography
          className="overlay-text"
          style={{
            textTransform: 'uppercase',
            float: 'right',
            backgroundColor: '#D824E7',
            transform: ' skew(-20deg)',
            padding: '10px',
            marginTop: '-20px',
          }}
        >
          <span
            style={{
              transform: 'skew(20deg)',
              display: 'flex',
              fontWeight: 'bold',
            }}
          >
            {userData?.tierCategory?.tierName[i18next?.language]}
          </span>
        </Typography>
      ) : (
        ''
      )}
    </CustomUploadFIleWrapper>
  );
};

export default ProfilePicture;
