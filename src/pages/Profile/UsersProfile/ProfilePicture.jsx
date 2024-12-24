import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { Box, Typography } from "@mui/material/index";
import CustomButton from "components/common-ui/CustomButton/index";
import {
  userProfilePictureRemoveStart,
  userProfilePictureUploadStart,
  getUserProfileImageStart,
} from "../../../redux-saga/redux/userProfile/index";
import { openErrorToaster } from "../../../helpers/toaster.helpers";
import { UploadProfileWrapper } from "./style";

const ProfileUpload = () => {
  const dispatch = useDispatch();
  const { profilePicLoading, profilePicRemoveLoading, profileImageLoading, progileImage } = useSelector(state => state?.sportbook?.userProfile)
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);

  console.log(!progileImage);


  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file && file.size <= 5000000) {
      setSelectedImage(file);
      const previewURL = URL.createObjectURL(file);
      setPreview(previewURL);
    }
    else {
      openErrorToaster({ message: 'Image should be less than 5MB' })
      setPreview(null)
    }
  };

    useEffect(() => {
	if (!progileImage) {
		dispatch(getUserProfileImageStart());
	}
	}, []);
    

  useEffect(()=> {
    if(progileImage){
        // setSelectedImage(progileImage) 
        setPreview(progileImage);
    }
  }, [progileImage])

  const handleUpload = () => {
    if (selectedImage) {
      const formData = new FormData();
      formData.append('image', selectedImage);
      dispatch(
        userProfilePictureUploadStart(formData)
    )
    setSelectedImage(null)
    } 
  };

  const handleRemove = () => {
    dispatch(userProfilePictureRemoveStart());
    setPreview(null)
  }

  return (
    <UploadProfileWrapper>
      <Typography variant='h6'>Upload Profile Picture</Typography>
      <Box className='upload-profile-box'>
        <input
          type="file"
          accept="image/*"
          id="profile-upload"
          onChange={handleImageChange}
          style={{ marginBottom: "10px", display: 'none' }}
        />

        <label className="profile-upload" htmlFor="profile-upload">
          {profileImageLoading
            ? <Box className="loading-box">
              <Typography variant='h6'>Loading...</Typography>
            </Box>
            : <img
              src={preview || '/images/uploadicon.png'}
              alt="Profile Preview"
            />
          }
        </label>

        <Box className='profile-upload-btn-wrap'>
          <CustomButton disabled={profilePicLoading || !selectedImage} variant={profilePicLoading ? '' : "primary-btn"} onClick={handleUpload} style={{ marginTop: "10px" }}>
            Upload
          </CustomButton>

          <CustomButton disabled={profilePicRemoveLoading || !progileImage} variant={profilePicRemoveLoading ? '' : "primary-btn"} onClick={handleRemove} style={{ marginTop: "10px" }}>
            Remove
          </CustomButton>
        </Box>
      </Box>
    </UploadProfileWrapper>
  );
};

export default ProfileUpload;
