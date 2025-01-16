import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import FooterWrapper from './style';
import {} from // DiscordIcon,
// InstagramIcon,
// MetaIcon,
// TwitterXIcon,
// YoutubeIcon,
'../../../assets/icons';
import Cms from './Cms';
import AboutUs from './Cms/AboutUs';
import config from '../../../config/app.config';
import logging from '../../../utils/Logging';

const Footer = ({ isSidebarToggle }) => (
  <FooterWrapper className={`footer-wrapper ${ isSidebarToggle ? 'side-navbar-expand' : '' }`}>
    <Box className="footer-inner-box">
      <Grid container spacing={1.5} justifyContent="space-between" className="footer-content-row">
        <Grid item className="about-column">
          <Box>
            <Box className="social-link-box">
              <Link to="/" className="link-item brand-logo">
                <img src="/assets/images/brand-logo/Yeet.svg" alt="Brand Logo" />
              </Link>
              {/* <Link to="/casino" className="link-item">
                <YoutubeIcon />
              </Link>
              <Link to="/casino" className="link-item">
                <TwitterXIcon />
              </Link>
              <Link to="/casino" className="link-item">
                <DiscordIcon />
              </Link>
              <Link to="/casino" className="link-item">
                <MetaIcon />
              </Link>
              <Link to="/casino" className="link-item">
                <InstagramIcon />
              </Link> */}
            </Box>
            <AboutUs />
            <Typography onClick={() => logging.toggleLogging()} variant="body1" className="copyright-text">
              © 2024 YEET.com | All Rights Reserved
            </Typography>
            <a
              href={`https://cert.gcb.cw/certificate?id=${ config.DOMAIN_LICENSE_TOKEN }`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/assets/images/gaming-control-board/GCB_Seal.svg"
                alt="Gaming License Validator"
                width="150"
                height="85"
                style={{ border: 'none' }}
              />
            </a>
          </Box>
        </Grid>
        <Cms />
      </Grid>
    </Box>
  </FooterWrapper>
);

export default Footer;
