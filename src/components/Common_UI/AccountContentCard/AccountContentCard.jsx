import React from 'react';
import PropTypes from 'prop-types';
import { Avatar, Button, CardActions, CardContent, CardHeader, CardMedia, Typography } from '@mui/material';
import CardWrapper from './style';

const AccountContentCard = (props) => {
  const { avatarContent, actionElement, title, verified, subheader, image, altText, children, cardActions } = props;

  return (
    <CardWrapper className="account-content-card">
      <CardHeader
        avatar={avatarContent && <Avatar className="account-content-card-header-avatar">{avatarContent}</Avatar>}
        action={actionElement}
        title={
          <div className="flex items-center justify-between w-full">
            <Typography variant="h6" className="account-content-card-header-title">
              {title}
            </Typography>
            {verified && (
              <Button
                variant="contained"
                color={verified ? 'success' : 'error'}
                className="!text-white !text-xs !px-2 !py-1 !rounded-full"
              >
                {verified ? 'Verified' : 'Unverified'}
              </Button>
            )}
          </div>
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
