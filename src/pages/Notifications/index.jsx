import React, { useEffect, useMemo, useState } from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import timezone from 'dayjs/plugin/timezone';
import { useTranslation } from 'react-i18next';
import { getUserNotificationStart, getUpdateNotificationStart } from '@reduxSaga/notifications/notifications.redux';
import CustomAccordion from '@component/Common_UI/CustomAccordion/CustomAccordion';
import CustomSectionHeading from '@component/Common_UI/CustomSectionHeading/CustomSectionHeading';
import BellIcon from '@assets/icons/Bell';
import EmailNotificationIcon from '@assets/icons/Email-Notification';
import NotificationsWrapper from './style';
import CustomPagination from '../../components/Common_UI/CustomPagination/CustomPagination';
import { normalizeNotification } from '../../helpers/helper';
// import { getUpdateNotificationStart } from '../../redux-saga/notifications/notifications.redux';

const Notifications = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const theme = useTheme();
  const [page, setPage] = useState(1);
  const { notificationData, notificationLoading, notificationId, updateNotificationLoading, updatingNotificationId } =
    useSelector((state) => state.notifications) || {};
  const [expanded, setExpanded] = useState(notificationId);
  const pageCount = notificationData?.total ? Math.ceil((notificationData.total || 1) / 10) : 1;
  //   const notiArray = (notificationData?.data || []).map((raw, index) =>
  //   normalizeNotification(raw, index)
  // );
  const notiArray = useMemo(
    () => (notificationData?.data || []).map(normalizeNotification),
    [notificationData?.data, t]
  );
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

  const handleChange = (currNotificationId) => (event, newExpanded) => {
    if (updateNotificationLoading) {
      return;
    }

    if (newExpanded) {
      setExpanded(currNotificationId);

      const notificationObj = notiArray.find((n) => n.id === currNotificationId);

      // update read notification if not read yet
      if (notificationObj && !notificationObj.isRead) {
        dispatch(
          getUpdateNotificationStart({
            notificationId: currNotificationId,
            isRead: true,
          })
        );
      }
    } else {
      setExpanded(false);
    }
  };

  return (
    <NotificationsWrapper className="notifications-wrapper">
      <Box className="notifications-section">
        <Box className="notifications-wrap">
          <Box className="notifications-box">
            <CustomSectionHeading headingIcon={<BellIcon />} headingText={t('allNotifications')} />

            {notiArray?.length > 0 ? (
              <>
                {notiArray?.map((item, index) => (
                  <CustomAccordion
                    key={item?.id || index}
                    expanded={expanded === item?.id}
                    onChange={handleChange(item?.id)}
                    disabled={updateNotificationLoading && updatingNotificationId !== item.id}
                    titleText={
                      <>
                        <Box className="icon-box">
                          <EmailNotificationIcon
                            fill={item?.isRead ? theme.palette.white.main : theme?.palette.secondary.main}
                          />
                        </Box>
                        <Box className="text-box">
                          <Typography
                            variant="h5"
                            className="title-text"
                            sx={{
                              color: item?.isRead
                                ? `${theme.palette.brightGray.mainOpacity} !important`
                                : `${theme.palette.secondary.main} !important`,
                            }}
                          >
                            {item?.title}
                            <Typography component="span" className="time-text">
                              {item?.createdAt
                                ? dayjs.utc(item?.createdAt).local().format('YYYY-MM-DD hh:mm A')
                                : 'Invalid Date'}
                            </Typography>
                          </Typography>
                          {/* <Typography variant="h6" className="subtitle-text">
                            {item.reference_type}
                          </Typography> */}
                        </Box>
                      </>
                    }
                    accordionContent={
                      <Box className="accordion-content">
                        <Typography
                          component="div"
                          className="notification-description"
                          dangerouslySetInnerHTML={{ __html: item.description }}
                        />
                      </Box>
                    }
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
