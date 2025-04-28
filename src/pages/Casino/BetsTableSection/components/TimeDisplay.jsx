/* eslint-disable array-bracket-spacing */
/* eslint-disable template-curly-spacing */
import { Skeleton } from '@mui/material';
import React, { useState, useEffect } from 'react';

const TimeDisplay = ({ utcTime }) => {
  const [createTime, setCreateTime] = useState('');

  useEffect(() => {
    const createdAt = new Date(utcTime);

    if (Number.isNaN(createdAt.getTime())) {
      setCreateTime('-');
      return;
    }
    const timeString = createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
    setCreateTime(timeString.toUpperCase());
  }, [utcTime]);

  return createTime ? <span>{createTime}</span> : <Skeleton />;
};

export default TimeDisplay;
