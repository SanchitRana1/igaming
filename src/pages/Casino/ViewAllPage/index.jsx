import React, { useEffect, useState } from 'react'
import { useParams ,useLocation} from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Typography } from '@mui/material';
import { v4 as uuidv4 } from 'uuid';
import { LOADER_HANDLER_TYPES } from 'constants/index';
import { openErrorToaster } from 'helpers/toaster.helpers';
import Loader from 'components/ui-kit/Loader/index';
import { getAuthToken } from 'helpers/cookie.helpers';
import { addToFavGamesStart, getCasinoGamesStart } from '../../../redux-saga/redux/casino/index';
import CasinoGameCard from '../components/Lobby/Components/CasinoGameCard/index';

const index = () => {
    const [initialLimit, setInitialLimit] = useState(24)
    const dispatch = useDispatch();
    const { t } = useTranslation();
    const token = getAuthToken();
    const { pathname } = useLocation();
    const { id } = useParams();
    const { userInfo } = useSelector((state) => state?.sportbook?.userInfo) || {}
    const { casinoGames, casinoGamesLoading } = useSelector((state) => state.sportbook.casino)
    const [loadMoreClicked, setLoadMoreClicked] = useState(false)


    useEffect(() => {
      window.scrollTo(0, 0);
    }, [pathname]);

    useEffect(() => {
    window.scrollTo(0, 0);
          dispatch(
            getCasinoGamesStart({
              userId: userInfo?.id,
              pageNo: 1,
              limit: initialLimit,
              categoryId: `["${id}"]`,
            })
          );
      }, []);

      // this function will call when you click on load more button
      useEffect(() => {
        if(initialLimit > 24)
        dispatch(
          getCasinoGamesStart({
            userId: userInfo?.id,
            pageNo: 1,
            limit: initialLimit,
            categoryId: `["${id}"]`,
          })
        );
      }, [initialLimit]);


      const handleFavouriteGame = (game) => {
        if (!token) {
          return openErrorToaster({ message: t('loginFirst') });
        }
        dispatch(
          addToFavGamesStart({
            casinoGameId: game?.casinoGameId,
            userId: userInfo?.id,
          })
        );
        return {}
      };

  return casinoGamesLoading && !loadMoreClicked ? (
    <Loader variant={LOADER_HANDLER_TYPES.content} />) :(
    <div>
      <Typography className="provider-name">All Slot Games </Typography>
      <div className="view-all-page-wrap mh-50">
      <section className="golabl-casino-section">
      <div className="card-grid">
        {casinoGames?.rows?.length && 
          casinoGames?.rows?.map((game) => (
            <div key={uuidv4()} className="">
                <div className="theme-card-wrap">
                  <div className="theme-card">
                    <CasinoGameCard
                      handleFavouriteGame={handleFavouriteGame}
                      game={game}
                    />
                  </div>
                </div>
              </div>
          ))
        }

        </div>
{/* ///////Load More button starts//////// */}           

<div className="d-flex justify-content-center align-items-center mt-4">
        <div>
          {!(
            casinoGames?.rows?.length >=
            casinoGames?.count
          ) && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {                 
                  setLoadMoreClicked(true)
                  if (
                    casinoGames?.rows?.length <
                    casinoGames?.count
                  ) {
                    setInitialLimit((prev) => prev+12)
                  }
                }}
                disabled={casinoGamesLoading}
              >
                {casinoGamesLoading ? <Loader variant={LOADER_HANDLER_TYPES.submit} /> : 'Load More'}
              </button>
            )}
        </div>
    </div>

  {/* /////Load More button ends////////////// */}

 </section>
        </div>
      
    </div>
  )
}

export default index