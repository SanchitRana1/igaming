import React from 'react';
import PropTypes from 'prop-types';
import { Avatar, Box, CardActions, CardContent, CardHeader, CardMedia, Typography } from '@mui/material';
import CardWrapper from './style';

const ResponsibleGamblingContentCard = (props) => {
  const { avatarContent, actionElement, bgImgSrc, heading, brandLogo, title, verified, subheader, image, altText, children, cardActions } = props;

  return (
    <CardWrapper className="responsible-gambling-content-card">
      {bgImgSrc && <Box className="heading-text-box" sx={{ backgroundImage: `url(${bgImgSrc})` }}>
        {heading && <Typography variant="h1" className="heading-text">
          {heading}
        </Typography>}
        {brandLogo && (
          <CardMedia component="img" width="184" height="60" image={brandLogo} alt={altText} className="heading-brand-logo-img" />
        )}
      </Box>}
      <CardHeader
        avatar={avatarContent && <Avatar className="responsible-gambling-content-card-header-avatar">{avatarContent}</Avatar>}
        action={actionElement}
        title={
          <>
            <Typography variant="h6" className="responsible-gambling-content-card-header-title">
              {title}
            </Typography>
            {verified && (
              <Box className={`verify-badge ${verified ? 'verified' : 'unverified'}`}>
                {verified ? 'Verified' : 'Unverified'}
              </Box>
            )}
          </>
        }
        subheader={
          <Typography component="p" className="responsible-gambling-content-card-header-subtitle">
            {subheader}
          </Typography>
        }
        className="responsible-gambling-content-card-header"
      />
      {image && (
        <CardMedia component="img" height="194" image={image} alt={altText} className="responsible-gambling-content-card-media" />
      )}
      <CardContent className="responsible-gambling-content-card-body">{children}</CardContent>
      {cardActions && <CardActions className="responsible-gambling-content-card-actions">{cardActions}</CardActions>}
    </CardWrapper>
  );
};

ResponsibleGamblingContentCard.propTypes = {
  avatarContent: PropTypes.node,
  actionElement: PropTypes.node,
  title: PropTypes.string.isRequired,
  subheader: PropTypes.string,
  image: PropTypes.string,
  altText: PropTypes.string,
  children: PropTypes.node,
  cardActions: PropTypes.node,
};

ResponsibleGamblingContentCard.defaultProps = {
  avatarContent: null, // Default to null to ensure no Avatar if not provided
  actionElement: null,
  subheader: '',
  image: null,
  altText: '',
  children: null,
  cardActions: null,
};

export default ResponsibleGamblingContentCard;
