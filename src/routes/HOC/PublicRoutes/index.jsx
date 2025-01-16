/* eslint-disable react/prop-types */
import React from 'react';
import MainLayout from '../../../components/layout/MainLayout';
import SuspenceWrapper from '../SuspenceWrapper';

const PublicRoute = ({ Component, showFooter = false }) => (
  <MainLayout showFooter={showFooter}>{SuspenceWrapper(Component)}</MainLayout>
);

export default PublicRoute;
