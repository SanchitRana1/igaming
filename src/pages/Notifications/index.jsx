import React, { useEffect, useState } from 'react';
import { Box, Pagination, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { getUserNotificationStart } from '@reduxSaga/notifications/notifications.redux';
import CustomAccordion from '../../components/Common_UI/CustomAccordion/CustomAccordion';
import NotificationsWrapper from './style';
import CustomSectionHeading from '../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import BellIcon from '../../assets/icons/Bell';
import EmailNotificationIcon from '../../assets/icons/Email-Notification';

const Notifications = () => {
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const { notificationData, notificationLoading, notificationId } = useSelector((state) => state.notifications) || {};
  const [expanded, setExpanded] = useState(notificationId);
  const pageCount = notificationData?.total ? Math.ceil((notificationData.total || 1) / 10) : 1;
  const notiArray = notificationData?.data || [];

  useEffect(() => {
    dispatch(
      getUserNotificationStart({
        page: 1,
        limit: 10,
      })
    );
  }, [dispatch]);

  const handlePageChange = (event, value) => {
    dispatch(
      getUserNotificationStart({
        page: value,
        limit: 10,
      })
    );
    setPage(value);
  };

  useEffect(() => {
    setExpanded(notificationId);
  }, [notificationId]);

  const handleChange = (panel) => (event, newExpanded) => {
    setExpanded(newExpanded ? panel : false);
  };

  return (
    <NotificationsWrapper className="notifications-wrapper">
      <Box className="notifications-section">
        <Box className="notifications-wrap">
          <Box className="notifications-box">
            <CustomSectionHeading headingIcon={<BellIcon />} headingText="All Notifications" />

            {notiArray &&
              notiArray.length &&
              notiArray.map((item, index) => (
                <CustomAccordion
                  key={item?.notification_id || index}
                  expanded={expanded === item?.notification_id}
                  onChange={handleChange(item?.notification_id)}
                  titleText={
                    <>
                      <Box className="icon-box">
                        <EmailNotificationIcon />
                      </Box>
                      <Box className="text-box">
                        <Typography variant="h5" className="title-text">
                          {item.reference_type}
                        </Typography>
                        <Typography variant="h6" className="subtitle-text">
                          {item.reference_type}
                        </Typography>
                        <Typography component="span" className="time-text">
                          2 days ago
                        </Typography>
                      </Box>
                    </>
                  }
                  accordionContent={<Typography component="span">{item.notification_message}</Typography>}
                />
              ))}

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
              <Pagination
                disabled={notificationLoading}
                count={pageCount}
                color="primary"
                page={page}
                onChange={handlePageChange}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </NotificationsWrapper>
  );
};

export default Notifications;
