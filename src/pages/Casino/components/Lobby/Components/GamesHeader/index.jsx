/* eslint-disable react/prop-types */
import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FavStarHeadingIcon } from 'components/ui-kit/Icons/iconComponents/FavStarHeadingIcon';
import { SliderLeftArrowIcon } from 'components/ui-kit/Icons/iconComponents/SliderLeftArrowIcon';
import { SliderRightArrowIcon } from 'components/ui-kit/Icons/iconComponents/SliderRightArrowIcon';
import {
  setProvider,
  setSearchGame,
  setTab,
} from 'redux-thunk/redux/slices/lobby.slice';
import { setGameCategoryId } from 'redux-thunk/redux/slices/games.slice';

const GamesHeader = (props) => {
  const { title, gameSubCategoryId ,recentGameData } = props;
  const { t } = useTranslation();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const viewAllHandler = (e) => {
    e.preventDefault();
    if (title === 'Recently Played') {
      navigate(`/casino/Recent Played Game`)
    }
    // navigate(`/casino/${title ? `${title}` : ''}`);
    dispatch(setProvider([]));
    dispatch(setSearchGame(''));
    dispatch(setGameCategoryId(gameSubCategoryId));
    dispatch(setTab('recentPlayGame'));
  };

  return (
    <div className="inner-heading  d-block  d-lg-flex align-items-center justify-content-between">
      <div className="d-flex align-items-center mb-lg-0">
        <FavStarHeadingIcon className="heading-icon" />
        <h4 className="text-uppercase">{title || t('casino')}</h4>
      {  recentGameData &&  recentGameData?.recentsGames?.length > 3 ? ( <a href="" className="heading-link" onClick={(e) => viewAllHandler(e)}>
          {t('viewAll')}
        </a> ) : " "}
   
      </div>

      <div className="slider-arrow-placeholder">
        <span>
          <SliderLeftArrowIcon />
        </span>
        <span>
          <SliderRightArrowIcon />
        </span>
      </div>
    </div>
  );
};

export default React.memo(GamesHeader);
