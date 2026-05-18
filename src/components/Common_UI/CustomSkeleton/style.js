import { Skeleton, styled } from '@mui/material';

const SkeletonWrapper = styled(Skeleton)(({ theme }) => ({
  width: '100%',
  height: '100%',
  margin: theme.spacing(0),
}));

export default SkeletonWrapper;
