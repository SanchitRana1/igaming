import React, { Suspense } from 'react';
import { LinearProgress } from '@mui/material';

const SuspenceWrapper = (Component) => (
  <Suspense fallback={<LinearProgress />}>
    <Component />
  </Suspense>
);

export default SuspenceWrapper;
