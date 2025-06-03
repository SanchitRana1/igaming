import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';
import { getSingleEventStart } from '../../../redux-saga/sportsbook/singleEvent/singleEvent.redux';
import Match from './Match';
import SingleEventWrapper from './style';
import BetsTableSection from '../../Casino/BetsTableSection';
import Tracker from './Tracker';
import { BackButtonWrapper } from '../../../style';
import CustomButtonIcon from '../../../components/Common_UI/CustomButton/CustomButtonIcon';
import ArrowLeftIcon from '../../../assets/icons/Arrow-Left';
import CustomBreadcrumbs from '../../../components/Common_UI/CustomBreadcrumbs/CustomBreadcrumbs';
import ScoreCard from '../../../components/Common_Sections/ScoreCardSection';

const SingleEvent = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const urlParams = new URLSearchParams(window.location.search);
  const matchId = urlParams.get('matchId');
  const providerMatchId = urlParams.get('providerMatchId');
  const isLive = urlParams.get('isLive');

  useEffect(() => {
    if (!matchId) {
      navigate('/sportsbook');
    } else {
      // dispatch(closeSingleEventSocket());
      dispatch(getSingleEventStart({ matchId, isLive }));
    }
    // dispatch(closeSingleEventSocket());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [matchId]);

  return (
    <SingleEventWrapper className="single-event-wrapper">
      <Box className="single-event-page-wrap">
        <Box className="single-event-section">
          <Box className="single-event-wrap">
            <Box className="single-event-box">
              <Tracker matchId={providerMatchId} />

              <BackButtonWrapper className="back-btn-wrapper">
                <CustomButtonIcon buttonType="tertiary" onClick={() => navigate(-1)}>
                  <ArrowLeftIcon />
                </CustomButtonIcon>
                <CustomBreadcrumbs
                  maxItems={3}
                  items={[
                    { label: 'Home', href: '/' },
                    { label: 'Sportsbook', href: '/sportsbook' },
                  ]}
                />
              </BackButtonWrapper>

              <ScoreCard />

              <Match navigate={navigate} />
            </Box>
          </Box>
        </Box>
      </Box>
      <BetsTableSection />
    </SingleEventWrapper>
  );
};

export default SingleEvent;
