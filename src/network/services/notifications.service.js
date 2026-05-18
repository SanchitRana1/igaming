import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

// const notiData = {
//   data: [
//     {
//       notification_id: '22',
//       notification_message: 'Add New Notifications Add New Notifications Add New Notifications',
//       reference_type: 'Add New Notifications',
//       created_at: '2025-01-30T06:48:03.000Z',
//       is_read: true,
//     },
//     {
//       notification_id: '21',
//       notification_message:
//         'Hello i am notification Hello i am notification Hello i am notification Hello i am notification',
//       reference_type: 'Hello i am notification',
//       created_at: '2025-01-30T06:42:14.000Z',
//       is_read: true,
//     },
//     {
//       notification_id: '20',
//       notification_message: 'skdjbv sjkdbsd sdkjvbsdkj kjsdbvkjsd ',
//       reference_type: 'friday test',
//       created_at: '2025-01-17T09:44:45.000Z',
//       is_read: true,
//     },
//     {
//       notification_id: '19',
//       notification_message:
//         'The issue is likely caused by the value of leagueFilterData. If leagueFilterData is null, undefined, or an empty object, the value prop of the Select component may not properly',
//       reference_type: 'animeshashasdf ',
//       created_at: '2025-01-17T06:26:39.000Z',
//       is_read: true,
//     },
//     {
//       notification_id: '18',
//       notification_message:
//         'Easy, type-safe, & lightweight push notification library for React.js. Written in TypeScript & compiled to JavaScript for robust code.',
//       reference_type: 'Animesh1145555555554',
//       created_at: '2025-01-13T10:45:30.000Z',
//       is_read: true,
//     },
//     {
//       notification_id: '17',
//       notification_message:
//         'Add the notifications component to the top of your React.js project. This is probably index.js or app.js. When using native: true, this step is not required.',
//       reference_type: 'Notifications Listing',
//       created_at: '2025-01-13T10:41:57.000Z',
//       is_read: true,
//     },
//     {
//       notification_id: '16',
//       notification_message:
//         "This page lists Wikipedia's tables of contents. For Wikipedia's community directory, see Wikipedia:Directories and indexes.",
//       reference_type: 'Add New Notifications',
//       created_at: '2025-01-13T10:23:07.000Z',
//       is_read: true,
//     },
//     {
//       notification_id: '15',
//       notification_message:
//         "This page lists Wikipedia's tables of contents. For Wikipedia's community directory, see Wikipedia:Directories and indexes.",
//       reference_type: 'Animesh999999999',
//       created_at: '2025-01-13T10:21:44.000Z',
//       is_read: false,
//     },
//     {
//       notification_id: '14',
//       notification_message:
//         "This page lists Wikipedia's tables of contents. For Wikipedia's community directory, see Wikipedia:Directories and indexes.",
//       reference_type: 'Animesh8888888888',
//       created_at: '2025-01-13T10:16:07.000Z',
//       is_read: false,
//     },
//     {
//       notification_id: '13',
//       notification_message:
//         "This page lists Wikipedia's tables of contents. For Wikipedia's community directory, see Wikipedia:Directories and indexes.",
//       reference_type: 'Animesh888888888',
//       created_at: '2025-01-13T10:15:22.000Z',
//       is_read: false,
//     },
//   ],
// };

export const getUserNotification = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/user/get-notification', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: false,
    params: data,
  });

export const getUpdateNotification = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/update-notification', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: false,
  });
