import React from 'react';
import { Link } from 'react-router-dom';
import { Box, SvgIcon } from '@mui/material';
import { FavoritesIcon } from '../../../assets/icons';

const FavLink = () => (
  <Box>
    <SvgIcon component="div" className="icon-box">
      <FavoritesIcon />
    </SvgIcon>
    <Link to="/casino/favourites" variant="caption" className="text">
      Favorites
    </Link>
  </Box>
);

export default FavLink;
