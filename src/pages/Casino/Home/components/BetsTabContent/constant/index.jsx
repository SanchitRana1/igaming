import React from 'react';
import { Stack } from '@mui/material';
import LiveCasinoIcon from '../../../../../../assets/icons/Live-Casino';

const imgPath = '/assets/images/stock-images/'; // Public path correction

const casinoPageTabsTextContent = {
  casinoLobbyTableContent: [
    {
      columns: [
        { field: 'game', headerName: 'Game' },
        { field: 'username', headerName: 'Username' },
        { field: 'time', headerName: 'Time', align: 'right' },
        { field: 'betAmount', headerName: 'Bet Amount', align: 'right' },
        { field: 'multiplier', headerName: 'Multiplier', align: 'right' },
        { field: 'payout', headerName: 'Payout', align: 'right' },
      ],
      rows: [
        {
          game: (
            <Stack direction="row">
              <LiveCasinoIcon /> <span>Lightning Roulette</span>
            </Stack>
          ),
          username: (
            <Stack direction="row">
              <img src={`${imgPath}pane-gold-img.webp`} alt="Icon" />
              <span>PartialFX</span>
            </Stack>
          ),
          time: '1:13 AM',
          betAmount: (
            <Stack direction="row-reverse !important">
              <img src={`${imgPath}currency-sui-img.webp`} alt="Icon" />
              <span>1316.314998..</span>
            </Stack>
          ),
          multiplier: '0.57x',
          payout: (
            <Stack direction="row-reverse !important">
              <img src={`${imgPath}currency-sui-img.webp`} alt="Icon" />
              <span>-565.56499943</span>
            </Stack>
          ),
        },
        {
          game: (
            <Stack direction="row">
              <LiveCasinoIcon /> <span>Lightning Roulette</span>
            </Stack>
          ),
          username: (
            <Stack direction="row">
              <img src={`${imgPath}pane-diamond-img.webp`} alt="Icon" />
              <span>SuperBetter</span>
            </Stack>
          ),
          time: '1:13 AM',
          betAmount: (
            <Stack direction="row-reverse !important">
              <img src={`${imgPath}currency-bitcoin-img.webp`} alt="Icon" />
              <span>1316.314998..</span>
            </Stack>
          ),
          multiplier: '2x',
          payout: (
            <Stack direction="row-reverse !important">
              <img src={`${imgPath}currency-bitcoin-img.webp`} alt="Icon" />
              <span>1.12587876</span>
            </Stack>
          ),
        },
        {
          game: (
            <Stack direction="row">
              <LiveCasinoIcon /> <span>Lightning Roulette</span>
            </Stack>
          ),
          username: (
            <Stack direction="row">
              <img src={`${imgPath}pane-ruby-img.webp`} alt="Icon" />
              <span>AdythyaSikh</span>
            </Stack>
          ),
          time: '1:13 AM',
          betAmount: (
            <Stack direction="row-reverse !important">
              <img src={`${imgPath}currency-solana-img.webp`} alt="Icon" />
              <span>1316.314998..</span>
            </Stack>
          ),
          multiplier: '0.57x',
          payout: (
            <Stack direction="row-reverse !important">
              <img src={`${imgPath}currency-solana-img.webp`} alt="Icon" />
              <span>1.12587876</span>
            </Stack>
          ),
        },
        {
          game: (
            <Stack direction="row">
              <LiveCasinoIcon /> <span>Lightning Roulette</span>
            </Stack>
          ),
          username: (
            <Stack direction="row">
              <img src={`${imgPath}pane-platinum-img.webp`} alt="Icon" />
              <span>StevenBaker</span>
            </Stack>
          ),
          time: '1:13 AM',
          betAmount: (
            <Stack direction="row-reverse !important">
              <img src={`${imgPath}currency-usd-img.webp`} alt="Icon" />
              <span>1316.314998..</span>
            </Stack>
          ),
          multiplier: '2x',
          payout: (
            <Stack direction="row-reverse !important">
              <img src={`${imgPath}currency-usd-img.webp`} alt="Icon" />
              <span>1.12587876</span>
            </Stack>
          ),
        },
        {
          game: (
            <Stack direction="row">
              <LiveCasinoIcon /> <span>Lightning Roulette</span>
            </Stack>
          ),
          username: (
            <Stack direction="row">
              <img src={`${imgPath}pane-bronze-img.webp`} alt="Icon" />
              <span>JohnDow</span>
            </Stack>
          ),
          time: '1:13 AM',
          betAmount: (
            <Stack direction="row-reverse !important">
              <img src={`${imgPath}currency-sui-img.webp`} alt="Icon" />
              <span>1316.314998..</span>
            </Stack>
          ),
          multiplier: '0.57x',
          payout: (
            <Stack direction="row-reverse !important">
              <img src={`${imgPath}currency-sui-img.webp`} alt="Icon" />
              <span>-565.56499943</span>
            </Stack>
          ),
        },
        {
          game: (
            <Stack direction="row">
              <LiveCasinoIcon /> <span>Lightning Roulette</span>
            </Stack>
          ),
          username: (
            <Stack direction="row">
              <img src={`${imgPath}pane-silver-img.webp`} alt="Icon" />
              <span>CasinoWolf</span>
            </Stack>
          ),
          time: '1:13 AM',
          betAmount: (
            <Stack direction="row-reverse !important">
              <img src={`${imgPath}currency-sui-img.webp`} alt="Icon" />
              <span>1316.314998..</span>
            </Stack>
          ),
          multiplier: '0.57x',
          payout: (
            <Stack direction="row-reverse !important">
              <img src={`${imgPath}currency-sui-img.webp`} alt="Icon" />
              <span>-565.56499943</span>
            </Stack>
          ),
        },
        {
          game: (
            <Stack direction="row">
              <LiveCasinoIcon /> <span>Lightning Roulette</span>
            </Stack>
          ),
          username: (
            <Stack direction="row">
              <img src={`${imgPath}pane-jade-img.webp`} alt="Icon" />
              <span>Winner</span>
            </Stack>
          ),
          time: '1:13 AM',
          betAmount: (
            <Stack direction="row-reverse !important">
              <img src={`${imgPath}currency-usd-img.webp`} alt="Icon" />
              <span>1316.314998..</span>
            </Stack>
          ),
          multiplier: '2x',
          payout: (
            <Stack direction="row-reverse !important">
              <img src={`${imgPath}currency-usd-img.webp`} alt="Icon" />
              <span>1.12587876</span>
            </Stack>
          ),
        },
      ],
    },
  ],
};

export default casinoPageTabsTextContent;
