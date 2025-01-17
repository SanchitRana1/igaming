/* eslint-disable array-bracket-spacing */
/* eslint-disable template-curly-spacing */
import { Skeleton } from '@mui/material';
import React, { useState, useEffect } from 'react';
import Decimal from 'decimal.js-light';

const TimeDisplay = ({ utcTime }) => {
  const [timeDiff, setTimeDiff] = useState('');

  useEffect(() => {
    const intervalId = setInterval(() => {
      const currentTime = new Date();
      const createdAt = new Date(utcTime);

      if (Number.isNaN(createdAt.getTime())) {
        setTimeDiff('-');
        return;
      }

      const diffInMillis = currentTime - createdAt;
      // const diffInSeconds = Math.floor(diffInMillis / 1000)
      const diffInSeconds = Math.floor(new Decimal(diffInMillis).dividedBy(1000));

      if (diffInSeconds < 60) {
        setTimeDiff(`${diffInSeconds} s`); // ${diffInSeconds !== 1 ? 's' : ''} ago`);
      } else if (diffInSeconds < 3600) {
        const diffInMinutes = Math.floor(new Decimal(diffInSeconds).dividedBy(60));
        setTimeDiff(`${diffInMinutes} m`); // ${diffInMinutes !== 1 ? 's' : ''} ago`);
      } else {
        const diffInHours = Math.floor(new Decimal(diffInSeconds).dividedBy(3600));
        setTimeDiff(`${diffInHours} h`); // ${diffInHours !== 1 ? 's' : ''} ago`);
      }
    }, 1000);

    return () => clearInterval(intervalId);
  }, [utcTime]);

  return timeDiff ? <span>{timeDiff}</span> : <Skeleton />;
};

export default TimeDisplay;
