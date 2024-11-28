/* eslint-disable consistent-return */
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { v4 as uuidv4 } from 'uuid';
import { getAuthToken } from 'helpers/cookie.helpers';
import {
  CASINO_LOAD_PAGINATION_LIMIT,
  INITIAL_CASINO_LIMIT,
  LOADER_HANDLER_TYPES,
} from 'constants/index';
import { openErrorToaster } from 'helpers/toaster.helpers';
import Loader from 'components/ui-kit/Loader/index';
import { addToFavGamesStart, getCasinoGamesStart } from '../../../../redux-saga/redux/casino/index';
import CasinoGameCard from '../Lobby/Components/CasinoGameCard/index';

const FilteredGames = () => {
  const token = getAuthToken();
  const { gameCategory = '' } = useParams();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const { casinoGames: filteredGames, casinoGamesLoading } = useSelector((state) => state.sportbook.casino)
  const { searchGame, provider, tab } = useSelector((state) => state?.lobby);
  const { userInfo } = useSelector((state) => state?.sportbook?.userInfo) || {}
  const { categoryId } = useSelector((state) => state.games);
  const [loadMoreClicked, setLoadMoreClicked] = useState(false)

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
  };

  const fetchMore = () => {
    setPage(page + 1);
    dispatch(
      getCasinoGamesStart({
        userId: userInfo?.id,
        limit: CASINO_LOAD_PAGINATION_LIMIT,
        search: searchGame,
        categoryId: categoryId ? `["${categoryId}"]` : [],
        providerId:
          provider?.length > 0
            ? `[${provider.flatMap((id) => `"${id.value}"`)?.toString()}]`
            : [],
        pageNo: page + 1,
      })
    );
  };

  useEffect(() => {
    if ((gameCategory || tab === 'lobby') && tab !== t('favorite')) {
      setPage(1);
      dispatch(
        getCasinoGamesStart({
          userId: userInfo?.id,
          limit: INITIAL_CASINO_LIMIT,
          search: searchGame,
          categoryId: categoryId ? `["${categoryId}"]` : [],
          providerId:
            provider?.length > 0
              ? `[${provider.flatMap((id) => `"${id.value}"`)?.toString()}]`
              : [],
          pageNo: 1,
        })
      );
    }
  }, [searchGame, provider]);

  return casinoGamesLoading && !loadMoreClicked ? (
    <Loader variant={LOADER_HANDLER_TYPES.content} />
  ) : (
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
                      game={game}
                    />
                  </div>
                </div>
              </div>
            ))}
        </div>
        {!filteredGames?.count > 0 && (
          <span className="d-block text-center text-muted p-4 small no-games">
            {t('noGames')}
          </span>
        )}
      </section>

      <div className="d-flex justify-content-center align-items-center mt-4">
        <div>
          {!(
            filteredGames?.rows?.length >=
            filteredGames?.count
          ) && (
              <button
                type="button"
                className="btn btn-secondary "
                onClick={() => {
                  setLoadMoreClicked(true)
                  if (
                    filteredGames?.rows?.length <
                    filteredGames?.count
                  ) {
                    fetchMore();
                  }
                }}
                disabled={casinoGamesLoading}
              >
                {casinoGamesLoading ? <Loader variant={LOADER_HANDLER_TYPES.submit} /> : t('loadMore')}
              </button>
            )}
        </div>
      </div>
    </div>
  );
};

export default React.memo(FilteredGames);
