import React, { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
// import MatchDetail from './MatchDetail';
// import { dashboardSocketHandler, disableMarketAndOutcomes } from '../../../../helpers/dashboardSocketHandler';
import sportsbookSocketInstance from '../../../../../helpers/socketInstance';
import { dashboardSocketHandler, disableMarketAndOutcomes } from '../../../../../helpers/dashboardSocketHandler';
import PopperSearchContentMarkets from './PopperSearchContentMarkets';

const MatchContent = ({ match, filterType, matchInfo }) => {
  const [matchDetails, setMatchDetails] = useState(match);
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language.split('-')[0];
  const isConnectionActive = useSelector((state) => state.sportsbook.setting.isConnectionActive);
  const betStatus = isConnectionActive === false ? false : `${matchDetails?.betStatus}` === '1';
  const isLive = `${matchDetails?.status}` === '1' && matchDetails?.isLive;
  const msgNumber = useRef(0);
  useEffect(() => {
    const socket = sportsbookSocketInstance();
    const matchRoomId = `${match?.sportId}-${match?.tournamentId}-${match?.matchId}`;
    const socketPayload = matchRoomId;
    socket.emit('joinroom', socketPayload, () => {});
    socket.on(matchRoomId, (data) => {
      dashboardSocketHandler(data, setMatchDetails, msgNumber, filterType);
    });
    return () => {
      socket.emit('leaveroom', socketPayload, () => {});
      socket.off(matchRoomId, () => {});
    };
  }, [match, isLive, filterType]);

  // Update match details when the match prop changes
  useEffect(() => {
    setMatchDetails(match);
  }, [match]);

  useEffect(() => {
    if (!isConnectionActive) {
      const market = disableMarketAndOutcomes(matchDetails?.matchMarkets);
      if (market) {
        setMatchDetails((current) => ({ ...current, matchMarkets: market }));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isConnectionActive]);

  return (
    <>
      <PopperSearchContentMarkets
        t={t}
        i18n={i18n}
        matchDate={matchDetails?.matchDate}
        teams={matchDetails?.teams}
        marketsLength={matchDetails?.totalMarket || 0}
        matchId={matchDetails?.matchId}
        sportId={matchDetails?.sportId}
        isFav={!!matchDetails?.favoriteMatch?.length}
        isLive={isLive}
        providerMatchId={matchDetails?.providerMatchId}
        matchTime={matchDetails?.matchTime}
        matchStatus={
          matchDetails?.matchStatus?.[currentLang] ||
          matchDetails?.matchStatus?.[i18n?.language] ||
          matchDetails?.matchStatus?.en ||
          ''
        }
        countryName={
          matchDetails?.country?.countryName?.[i18n?.language] || matchDetails?.country?.countryName?.en || ''
        }
        matchDetails={matchDetails}
        betStatus={betStatus}
        matchScore={matchDetails?.score}
        breadcrumbsItems={[
          { label: matchInfo.sportName || '', href: `/sportsbook/${matchInfo?.sportId || ''}` },
          {
            label: matchInfo.countryName || '',
            href: `/sportsbook/${matchInfo?.sportId || ''}/${matchInfo?.countryId || ''}`,
          },
          {
            label: matchInfo.tournamentName || '',
            href: `/sportsbook/${matchInfo?.sportId || ''}/${matchInfo?.countryId || ''}/${matchInfo?.tournamentId || ''}`,
          },
        ]}
      />

      {/* <Markets match={matchDetails} market={matchDetails.matchMarkets} betStatus={betStatus} isLive={isLive} /> */}
    </>
  );
};

export default MatchContent;
