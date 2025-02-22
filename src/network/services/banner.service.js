import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice/index';

const getBannerData = () =>
  axiosInstanceService(METHOD_TYPES.get, '/common/get-banners', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

const updateBannerCount = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/common/banner-count-update',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
  );

export { getBannerData, updateBannerCount };
