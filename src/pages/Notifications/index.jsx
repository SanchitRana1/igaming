import React, { useEffect, useState } from 'react';
import { Pagination } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { getUserNotificationStart } from '../../redux-saga/notifications/notifications.redux';

const Notifications = () => {
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const { notificationData, notificationLoading } = useSelector((state) => state.notifications) || {};
  // const pageCount = notificationData?.total ? Math.ceil((notificationData.total || 1) / 10) : 1;

  useEffect(() => {
    dispatch(
      getUserNotificationStart({
        page: 1,
        limit: 10,
      })
    );
  }, [dispatch]);

  const handlePageChange = (event, value) => {
    console.log(value, 'value');
    dispatch(
      getUserNotificationStart({
        page: value,
        limit: 10,
      })
    );
    setPage(value);
  };

  return (
    <div>
      {notificationData &&
        notificationData.length &&
        notificationData.map((item, index) => (
          <div style={{ margin: '10px' }} key={item?.notification_id || index}>
            <div>{item.reference_type}</div>
            <div>{item.notification_message}</div>
          </div>
        ))}
      <div>
        <Pagination disabled={notificationLoading} count={10} color="primary" page={page} onChange={handlePageChange} />
      </div>
    </div>
  );
};

export default Notifications;
