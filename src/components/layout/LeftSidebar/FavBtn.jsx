import { Accordion, AccordionSummary, SvgIcon, Typography } from '@mui/material';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FavoritesIcon } from '../../../assets/icons';
import { toggleLoginModal } from '../../../redux-saga/UI/UI.redux';

const FavBtn = ({ handleNavigate }) => {
  const isLoggedIn = useSelector((state) => state.user.isLoggedIn);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const navigateToFav = () => {
    if (isLoggedIn) {
      navigate('/casino/favourites');
      handleNavigate();
    } else {
      dispatch(toggleLoginModal());
    }
  };

  return (
    <Accordion>
      <AccordionSummary onClick={navigateToFav}>
        <SvgIcon component="div" className="icon-box">
          <FavoritesIcon />
        </SvgIcon>
        <Typography to="/casino/favourites" variant="caption" className="text">
          Favorites
        </Typography>
      </AccordionSummary>
    </Accordion>
  );
};

export default FavBtn;
