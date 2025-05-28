import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';
import { useTranslation } from 'react-i18next';
import Matches from './Matches';
import { getSportsEventStart, getTournamentEventStart } from '../../../redux-saga/sportsbook/sport/sport.redux';
import CustomTabs from '../../../components/Common_UI/CustomTabs/CustomTabs';
import SportsbookOddsWrapper from '../../../components/Common_Sections/SportsbookOddsSection/style';
import CustomButtonIcon from '../../../components/Common_UI/CustomButton/CustomButtonIcon';
import ArrowLeftIcon from '../../../assets/icons/Arrow-Left';
import Tournament from './Tournament';
import BetsTableSection from '../../Casino/BetsTableSection';
import CustomBreadcrumbs from '../../../components/Common_UI/CustomBreadcrumbs/CustomBreadcrumbs';

const SportEvent = () => {
  const dispatch = useDispatch();
  const { sportId, tournamentId } = useParams();
  const { sportsEvents, isSportEventLoading, allSports } = useSelector((state) => state.sportsbook.sport);
  const { i18n } = useTranslation();
  const navigate = useNavigate();

  const sportInfo = allSports.find((sport) => sport.sportId === sportId);
  const filterList = useMemo(
    () => [
      { id: 1, name: 'Live & Upcoming' },
      { id: 2, name: 'Outrights' },
      { id: 3, name: `All ${sportInfo?.sportName[i18n.language]}` },
    ],
    [i18n.language, sportInfo]
  );
  const [selectedCategory, setSelectedCategory] = useState(filterList[0].id);
  // const tournamentInfo = tournamentId && sportsEvents?.[0]?.Tournaments?.[0]?.tournamentName[i18n.language];
  useEffect(() => {
    let params;
    if (sportId) {
      let all = true;
      params = {
        all,
        sportId,
        isMatch: true,
      };
      if (selectedCategory === 2) {
        all = false;
        params = {
          all,
          sportId,
          isMatch: false,
        };
      }
      if (selectedCategory === 3) {
        all = false;
        params = {
          all,
          sportId,
        };
      }
      dispatch(getSportsEventStart({ ...params }));
    }
  }, [dispatch, sportId, tournamentId, selectedCategory]);

  const handleTournaments = (id) => {
    dispatch(getTournamentEventStart({ tournamentId: id }));
  };

  const linkGamesTab = useMemo(
    () =>
      filterList.map((info) => ({
        label: info?.name?.[i18n.language] || info.name || '',
        value: info.id,
      })),
    [filterList, i18n.language]
  );
  const linkGamesTabPanel = useMemo(
    () =>
      filterList.map((cat) => ({
        value: cat.id,
        content:
          cat?.id === selectedCategory ? (
            <Box className="parent-accordion-box">
              {isSportEventLoading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
                  <CircularProgress size={32} />
                </Box>
              ) : sportsEvents?.length > 0 ? (
                sportsEvents.map((event, idx) => (
                  <Matches key={event.id || idx} matches={event} tab={cat.id} handleTournaments={handleTournaments} />
                ))
              ) : (
                <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>No Matches Found</Box>
              )}
            </Box>
          ) : null,
      })),
    [filterList, sportsEvents, isSportEventLoading, selectedCategory, tournamentId]
  );

  const handleCategoryChange = (_, value) => {
    setSelectedCategory(value);
  };

  return (
    <SportsbookOddsWrapper className="sportsbook-odds-wrapper">
      <Box className="sportsbook-odds-section">
        <Box className="sportsbook-odds-wrap">
          <Box className="sportsbook-odds-box">
            <Box className="back-btn-content-box">
              <CustomButtonIcon buttonType="tertiary" onClick={() => navigate(-1)}>
                <ArrowLeftIcon />
              </CustomButtonIcon>

              <CustomBreadcrumbs
                maxItems={3}
                items={[
                  { label: 'Home', href: '/' },
                  { label: 'Sportsbook', href: '/sportsbook' },
                  { label: sportInfo?.sportName?.[i18n.language] }, // last item has no href
                ]}
              />

              {/* <Box className="text-box">
                <Typography variant="h2" className="heading-text">
                  {sportInfo?.sportName[[i18n.language]]}
                </Typography>
                {tournamentId && (
                  <Typography variant="body1" className="para-text">
                    {tournamentInfo}
                  </Typography>
                )}
              </Box> */}
            </Box>
            {tournamentId ? (
              <Box className="tournaments-accordion-box">
                <Tournament serchId={tournamentId} />
              </Box>
            ) : (
              <CustomTabs
                tabs={linkGamesTab}
                tabPanels={linkGamesTabPanel}
                defaultValue={linkGamesTab[0]?.value}
                onChange={handleCategoryChange}
                useButtonTabs
                loading={isSportEventLoading}
              />
            )}
          </Box>
        </Box>
      </Box>
      <BetsTableSection />
    </SportsbookOddsWrapper>
  );
};

export default SportEvent;
