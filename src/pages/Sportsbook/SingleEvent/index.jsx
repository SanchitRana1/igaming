import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';
import {
  closeSingleEventSocket,
  getSingleEventStart,
} from '../../../redux-saga/sportsbook/singleEvent/singleEvent.redux';
import Match from './Match';
import SingleEventWrapper from './style';
import Tracker from './Tracker/Tracker';
import { BackButtonWrapper, TrackerHolderWrapper } from '../../../style';
import CustomButtonIcon from '../../../components/Common_UI/CustomButton/CustomButtonIcon';
import ArrowLeftIcon from '../../../assets/icons/Arrow-Left';
import CustomBreadcrumbs from '../../../components/Common_UI/CustomBreadcrumbs/CustomBreadcrumbs';
import BetsTableSection from '../BetsTableSection';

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
      dispatch(getSingleEventStart({ matchId, isLive }));
    }

    return () => {
      dispatch(closeSingleEventSocket());
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [matchId]);

  return (
    <>
      <TrackerHolderWrapper className="tracker-holder-wrapper">
        <Tracker matchId={providerMatchId} />

        <SingleEventWrapper className="single-event-wrapper">
          <Box className="single-event-page-wrap">
            <Box className="single-event-section">
              <Box className="single-event-wrap">
                <Box className="single-event-box">
                  <BackButtonWrapper className="back-btn-wrapper">
                    <CustomButtonIcon buttonType="tertiary" onClick={() => navigate(-1)}>
                      <ArrowLeftIcon />
                    </CustomButtonIcon>
                    <CustomBreadcrumbs
                      maxItems={3}
                      items={[
                        { label: 'Home', href: '/' },
                        { label: 'Sportsbook', href: '/sportsbook' },
                        { label: 'Market', href: '/sportsbook' },
                      ]}
                    />
                  </BackButtonWrapper>
                  <Match navigate={navigate} />
                </Box>
              </Box>
            </Box>
          </Box>
        </SingleEventWrapper>
      </TrackerHolderWrapper>

      <BetsTableSection />
    </>
  );
};

export default SingleEvent;
