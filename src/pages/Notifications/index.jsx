import React, { useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import timezone from 'dayjs/plugin/timezone';
import { useTranslation } from 'react-i18next';
import { getUserNotificationStart } from '@reduxSaga/notifications/notifications.redux';
import CustomAccordion from '@component/Common_UI/CustomAccordion/CustomAccordion';
import CustomSectionHeading from '@component/Common_UI/CustomSectionHeading/CustomSectionHeading';
import BellIcon from '@assets/icons/Bell';
import EmailNotificationIcon from '@assets/icons/Email-Notification';
import NotificationsWrapper from './style';
import CustomPagination from '../../components/Common_UI/CustomPagination/CustomPagination';

const Notifications = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const { notificationData, notificationLoading, notificationId } = useSelector((state) => state.notifications) || {};
  const [expanded, setExpanded] = useState(notificationId);
  const pageCount = notificationData?.total ? Math.ceil((notificationData.total || 1) / 10) : 1;
  const notiArray = notificationData?.data || [];
  dayjs.extend(localizedFormat);
  dayjs.extend(utc);
  dayjs.extend(timezone);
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

            {notiArray.length > 0 ? (
              <>
                {notiArray.map((item, index) => (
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
                            {item.created_at
                              ? dayjs.utc(item.created_at).local().format('YYYY-MM-DD hh:mm A')
                              : 'Invalid Date'}{' '}
                          </Typography>
                        </Box>
                      </>
                    }
                    accordionContent={<Typography component="span">{item.notification_message}</Typography>}
                  />
                ))}

                <CustomPagination
                  count={pageCount}
                  page={page}
                  onChange={handlePageChange}
                  disabled={notificationLoading}
                />
              </>
            ) : (
              !notificationLoading && (
                <Typography sx={{ textAlign: 'center', py: 5 }}>{t('noNotifications')}</Typography>
              )
            )}
          </Box>
        </Box>
      </Box>
    </NotificationsWrapper>
  );
};

export default Notifications;
