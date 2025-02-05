import React, { useEffect, useState } from 'react';
import { Accordion, AccordionDetails, AccordionSummary, Pagination, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { getUserNotificationStart } from '../../redux-saga/notifications/notifications.redux';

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
    <div>
      <Typography>All Notifications:</Typography>
      {notiArray &&
        notiArray.length &&
        notiArray.map((item, index) => (
          <Accordion
            key={item?.notification_id || index}
            expanded={expanded === item?.notification_id}
            onChange={handleChange(item?.notification_id)}
          >
            <AccordionSummary
              // expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1-content"
              id="panel1-header"
            >
              <Typography component="span">{item.reference_type}</Typography>
            </AccordionSummary>
            <AccordionDetails>{item.notification_message}</AccordionDetails>
          </Accordion>
        ))}
      <div style={{ background: 'white' }}>
        <Pagination
          disabled={notificationLoading}
          count={pageCount}
          color="primary"
          page={page}
          onChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default Notifications;
