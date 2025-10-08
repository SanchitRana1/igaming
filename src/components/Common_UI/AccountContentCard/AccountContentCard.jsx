import React from 'react';
import PropTypes from 'prop-types';
import { Avatar, Box, CardActions, CardContent, CardHeader, CardMedia, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CardWrapper from './style';

const AccountContentCard = (props) => {
  const { t } = useTranslation();
  const {
    avatarContent,
    actionElement,
    bgImgSrc,
    heading,
    brandLogo,
    title,
    verified,
    subheader,
    image,
    altText,
    children,
    cardActions,
  } = props;

  return (
    <CardWrapper className="account-content-card">
      {bgImgSrc && (
        <Box className="heading-text-box" sx={{ backgroundImage: `url(${bgImgSrc})` }}>
          {heading && (
            <Typography variant="h1" className="heading-text">
              {heading}
            </Typography>
          )}
          {brandLogo && (
            <CardMedia
              component="img"
              width="184"
              height="60"
              image={brandLogo}
              alt={altText}
              className="heading-brand-logo-img"
            />
          )}
        </Box>
      )}
      <CardHeader
        avatar={avatarContent && <Avatar className="account-content-card-header-avatar">{avatarContent}</Avatar>}
        action={actionElement}
        title={
          <>
            <Typography variant="h6" className="account-content-card-header-title">
              {title}
            </Typography>
            {verified && (
              <Box className={`verify-badge ${verified ? 'verified' : 'unverified'}`}>
                {verified ? t('verified') : t('unverified')}
              </Box>
            )}
          </>
        }
        subheader={
          <Typography component="p" className="account-content-card-header-subtitle">
            {subheader}
          </Typography>
        }
        className="account-content-card-header"
      />
      {image && (
        <CardMedia component="img" height="194" image={image} alt={altText} className="account-content-card-media" />
      )}
      <CardContent className="account-content-card-body">{children}</CardContent>
      {cardActions && <CardActions className="account-content-card-actions">{cardActions}</CardActions>}
    </CardWrapper>
  );
};

AccountContentCard.propTypes = {
  avatarContent: PropTypes.node,
  actionElement: PropTypes.node,
  title: PropTypes.string.isRequired,
  subheader: PropTypes.string,
  image: PropTypes.string,
  altText: PropTypes.string,
  children: PropTypes.node,
  cardActions: PropTypes.node,
};

AccountContentCard.defaultProps = {
  avatarContent: null, // Default to null to ensure no Avatar if not provided
  actionElement: null,
  subheader: '',
  image: null,
  altText: '',
  children: null,
  cardActions: null,
};

export default AccountContentCard;
