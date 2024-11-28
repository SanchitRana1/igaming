/* eslint-disable react/prop-types */
import React, { useState } from 'react';
import { Grid, Menu, MenuItem, Skeleton, Typography } from '@mui/material';
import { getNotificationData } from 'redux-thunk/thunk/notification.thunk';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import InfiniteScroll from 'react-infinite-scroll-component';
import moment from 'moment';
import useStyles from '../../components/layout/Header/Header.styles';

const Notification = ({
  handleCloseNotification,
  // eslint-disable-next-line no-unused-vars
  handleClickNotification,
  // eslint-disable-next-line no-unused-vars
  setOpenNotification,
  openNotification,
  handleReadMessage,
}) => {
  const dispatch = useDispatch();
  const classes = useStyles();
  const openNotificationDropdown = Boolean(openNotification);
  const { notificationData } = useSelector((state) => state.notification) || {};
  const [page, setPage] = useState(2);
  const perPage = 10;
  const loadMoreNotifications = () => {
    dispatch(getNotificationData({ page, perPage }));
    setPage((prevPage) => prevPage + 1);
  };
  return (
    <Grid className="account-btn-wrap">
      <Menu
        style={{ height: '820px', overflow: 'hidden' }}
        anchorEl={openNotification}
        open={openNotificationDropdown}
        onClose={handleCloseNotification}
        onClick={handleCloseNotification}
        PaperProps={{ elevation: 0 }}
        disableScrollLock
        className={classes['header-user-menu']}
        MenuListProps={{ className: classes['user-section-list'] }}
      >
        <Grid m={0}>
          <div className="user-name" style={{ marginLeft: '20px' }}>
            <h4 className="mt-3" style={{ fontSize: '18px' }}>
              Notifications
            </h4>
          </div>
        </Grid>
        <Grid style={{ width: '500px' }}>
          <InfiniteScroll
            dataLength={notificationData?.notification?.length || 0}
            next={loadMoreNotifications}
            hasMore={notificationData?.totalPages >= page}
            loader={
              <>
                {[...Array(4)].map((_) => (
                  <MenuItem
                    style={{ display: 'block', height: '100px' }}
                    key={`skeleton-${_}`}
                  >
                    <Grid container style={{ display: 'flex' }}>
                      <Skeleton
                        variant="circular"
                        width={35}
                        height={35}
                        style={{ marginTop: '7px' }}
                      />
                      <Skeleton
                        variant="text"
                        width="100%"
                        height={60}
                        style={{ marginLeft: '7px' }}
                      />
                    </Grid>
                    <Skeleton variant="text" width="90%" height={20} />
                  </MenuItem>
                ))}
              </>
            }
            height={580}
          >
            {notificationData?.notification?.length > 0 ? (
              notificationData.notification.map(
                ({
                  description,
                  title,
                  image,
                  url,
                  isRecent,
                  id,
                  createdAt,
                }) => (
                  <MenuItem
                    style={{
                      marginTop: '5px',
                      display: 'block',
                      // height: '90px',
                      cursor: url ? 'pointer' : 'default',
                    }}
                    key={id}
                    className={isRecent ? 'new-notification' : ''}
                    onClick={() => handleReadMessage(id)}
                  >
                    <Grid
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        // alignItems: 'center',
                      }}
                    >
                      {image?.length ? (
                        <img
                          src={image}
                          alt=""
                          style={{
                            width: '60px',
                            height: '60px',
                            marginTop: '7px',
                            borderRadius: '30px',
                          }}
                        />
                      ) : (
                        <img
                          src="/images/z50logo.png"
                          alt=""
                          style={{
                            width: '60px',
                            height: '60px',
                            marginTop: '7px',
                            borderRadius: '30px',
                          }}
                        />
                      )}
                      <Grid
                        style={{
                          padding: '0.75rem',
                          width: '100%',
                        }}
                      >
                        <NavLink
                          to={url}
                          className="dropdown-item"
                          style={{
                            fontSize: '18px',
                            cursor: url ? 'pointer' : 'default',
                            padding: '0px',
                          }}
                        >
                          {title?.EN}
                        </NavLink>
                        <Typography
                          style={{
                            fontFamily: 'cursive',
                            width: '100%',
                            whiteSpace: 'break-spaces',
                          }}
                        >
                          {description?.EN || 'No description available'}
                        </Typography>
                      </Grid>
                      <Grid
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        {moment(createdAt).format('DD MMM HH:mm')}
                      </Grid>
                    </Grid>
                  </MenuItem>
                )
              )
            ) : (
              <span
                className="dropdown-item"
                style={{ color: 'white', marginTop: '180px' }}
              >
                No notifications available
              </span>
            )}
          </InfiniteScroll>
        </Grid>
      </Menu>
    </Grid>
  );
};

export default Notification;
