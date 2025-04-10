import React from 'react';
import WinningListCard from '../components/WinningListCard';

const imgPath = '/assets/images/stock-images/';
const logoCount = 12; // Total number of unique images

const winningListSliderCards = Array.from({ length: 24 }, (_, i) => {
  const logoNum = ((i % logoCount) + 1).toString().padStart(2, '0'); // Ensures "01", "02", etc.
  return {
    id: i + 1,
    winningListCardContent: (
      <WinningListCard winningListImgSrc={`${imgPath}winning-list-slider-img-${logoNum}.webp`} userNameText={`User ${logoNum}`} amountText={`$1${logoNum}.10`} />
    ),
  };
});

const winningListSliderTextContent = {
  winningListSlider: winningListSliderCards,
};

export default winningListSliderTextContent;
