import React from 'react';
import { Box } from '@mui/material';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import { useTranslation } from 'react-i18next';
import MatchContent from './MatchContent';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
// import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';

const Match = ({
  matchArray,
  handleLoadMoreClick,
  filterType = '',
  loadMoreButtonDisabled = false,
  loadMoreButtonLoading = false,
}) => {
  const { t } = useTranslation();

  // eslint-disable-next-line react/jsx-no-useless-fragment
  return (
    <>
      {matchArray?.map((match) => (
        <MatchContent key={match.id || match.matchId} match={match} filterType={filterType} />
      ))}
      {!loadMoreButtonDisabled && (
        <Box className="load-more-btn-box">
          <CustomButton buttonType="quaternary" onClick={handleLoadMoreClick}>
            {loadMoreButtonLoading ? <ThreeDotLoader /> : t('loadMore')}
          </CustomButton>
        </Box>
      )}
    </>
  );
};
export default Match;
