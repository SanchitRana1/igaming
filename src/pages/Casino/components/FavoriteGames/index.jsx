import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
// import { FavouriteGreyIcon } from 'components/ui-kit/Icons/iconComponents/FavouriteGreyIcon';
import { v4 as uuidv4 } from 'uuid';
import { getAuthToken } from 'helpers/cookie.helpers';
import { INITIAL_CASINO_LIMIT, LOADER_HANDLER_TYPES } from 'constants/index';
import Loader from 'components/ui-kit/Loader/index';
import { openErrorToaster } from 'helpers/toaster.helpers';
import { addToFavGamesStart, getCasinoFavoritesStart } from '../../../../redux-saga/redux/casino/index';
import CasinoGameCard from '../Lobby/Components/CasinoGameCard/index';

const FavoriteGames = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const isLoggedIn = getAuthToken();
  const [page, setPage] = useState(1);
  const [loadMoreClicked, setLoadMoreClicked] = useState(false)
  const { searchGame, provider, tab } = useSelector((state) => state?.lobby);
  const { categoryId } = useSelector((state) => state.games);
  const { casinoFavorites: filteredGames, casinoFavoritesLoading ,casinoFavouriteMoreLoading , casinoFavouriteLength} = useSelector((state) => state.sportbook.casino)

  const handleFavouriteGame = (game) => {
    if (!isLoggedIn) {
      return openErrorToaster({ message: t('loginFirst') });
    }
    return dispatch(
      addToFavGamesStart({
        casinoGameId: game?.casinoGameId,
        isFavouritePage:true
      })
    );
  };

  const fetchMore = () => {
    setPage(page + 1);
    dispatch(
      getCasinoFavoritesStart({
        limit: INITIAL_CASINO_LIMIT,
        pageNo: page + 1,
        search: searchGame,
        categoryId: categoryId ? `["${categoryId}"]` : [],
        providers: provider?.length > 0 ? `[${provider.flatMap((id) => `"${id.value}"`)?.toString()}]` : [],
        casinoFavouriteLoadMore:true
      })
    );
  };

  useEffect(() => {
    if (isLoggedIn && tab === t('favorite')) {
      setPage(1);
      dispatch(
        getCasinoFavoritesStart({
          limit: INITIAL_CASINO_LIMIT,
          pageNo: 1,
          search: searchGame,
          categoryId: categoryId ? `["${categoryId}"]` : [],
          providers:
            provider?.length > 0
              ? `[${provider.flatMap((id) => `"${id.value}"`)?.toString()}]`
              : [],
        })
      );
    }
  }, [tab, categoryId, searchGame, provider]);

  return casinoFavoritesLoading && !loadMoreClicked ? (
    <Loader variant={LOADER_HANDLER_TYPES.content} />
  ) : (
<>
<h6 className='activeclass'>  <img src="/images/sportsbook/sm-heart-active.svg" alt="heart" /> Favorites</h6>

    <div className="view-all-page-wrap mh-50">
      <section className="golabl-casino-section">
        <div className="card-grid">
          {filteredGames?.count > 0 &&
            filteredGames?.rows?.map((game) => (
              <div key={uuidv4()} className="">
                <div className="theme-card-wrap">
                  <div className="theme-card">
                    <CasinoGameCard
                      handleFavouriteGame={handleFavouriteGame}
                      game={{
                        ...game,
                        ...game?.CasinoGame,
                        favorite: [{ casinoGameId: game?.casinoGameId }],
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
        </div>
        {!filteredGames?.rows?.length > 0 && (
          <span className="d-block text-center text-muted p-4 small no-games">
            {t('noGames')}
          </span>
        )}
      </section>

      <div className="d-flex justify-content-center align-items-center mt-4">
        <div>
          {casinoFavouriteLength?.rows?.length > 0 &&
            filteredGames?.count > casinoFavouriteLength?.rows?.length && (
              <button
                type="button"
                className="btn btn-secondary "
                onClick={() => {
                  setLoadMoreClicked(true)
                  if (
                    casinoFavouriteLength?.rows?.length <
                    filteredGames?.count
                  ) {
                    fetchMore();
                  }
                }}
                disabled={casinoFavouriteMoreLoading}
              >
                {casinoFavouriteMoreLoading ? <Loader variant={LOADER_HANDLER_TYPES.submit} /> : t('loadMore')}
              </button>
            )}
        </div>
      </div>
    </div>
            
    </>
  );
};

export default React.memo(FavoriteGames);
