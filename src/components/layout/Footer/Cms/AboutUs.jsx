import { Box } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import { getCmsData } from '../../../../helpers/helper';

const AboutUs = () => {
  const aboutUs = useSelector((state) => state.cms.aboutUs);
  return aboutUs ? <Box className="footer-pera-text">{getCmsData(aboutUs?.content?.en || '')}</Box> : null;
};

export default AboutUs;
