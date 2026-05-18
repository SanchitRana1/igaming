import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);

function convertUtcToLocal(utcDate, format = 'YYYY-MM-DD HH:mm:ss A') {
  const userTimeZone = dayjs.tz.guess();
  return dayjs.utc(utcDate).tz(userTimeZone).format(format);
}

export default convertUtcToLocal;
