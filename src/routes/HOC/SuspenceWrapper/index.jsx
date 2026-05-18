import React, { Suspense } from 'react';
import BrandLogoLoaderSection from '../../../components/Common_Sections/BrandLogoLoaderSection';

const SuspenceWrapper = (Component) => (
  <Suspense fallback={<BrandLogoLoaderSection className="inside-content-loader" />}>
    <Component />
  </Suspense>
);

export default SuspenceWrapper;
