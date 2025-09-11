import { Box, styled } from '@mui/material';

const ScoreCardWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  minHeight: theme.spacing(12.5),
  backgroundColor: theme.palette.oxfordBlue.main,
  borderRadius: theme.spacing(0.5),
  margin: `${theme.spacing(-0.75)} auto ${theme.spacing(0)}`,

  '.score-card-section': {
    width: '100%',

    '.score-card-wrap': {
      '.score-card-box': {
        width: '100%',
        minHeight: theme.spacing(12.5),
        borderRadius: theme.spacing(0.5),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        padding: theme.spacing(1),
        position: 'relative',

        '&::before': {
          content: '""',
          width: '100%',
          height: '100%',
          backgroundImage: 'url("../../../../public/assets/images/stock-images/sports-img.webp")',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: 'inherit',
          pointerEvents: 'none',
          filter: 'contrast(0.75) brightness(0.75) opacity(0.5)',
          position: 'absolute',
          inset: theme.spacing(0),
        },

        '&::after': {
          content: '""',
          width: '100%',
          height: '100%',
          backgroundColor: theme.palette.cetaceanBlue.main,
          borderRadius: 'inherit',
          pointerEvents: 'none',
          filter: 'opacity(0.5)',
          position: 'absolute',
          inset: theme.spacing(0),
        },

        '.MuiTableContainer-root': {
          '--table-border-radius': theme.spacing(0.25),
          width: 'fit-content',
          backgroundColor: theme.palette.cetaceanBlue.main,
          backgroundImage: 'none !important',
          borderRadius: 'var(--table-border-radius)',
          boxShadow: `0 0 10px rgba(${theme.palette.cetaceanBlue.mainOpacity}, 0.5)`,
          overflow: 'hidden',
          zIndex: 1,

          '.MuiTable-root': {
            '.MuiTableRow-root': {
              '.MuiTableCell-root': {
                backgroundColor: theme.palette.oxfordBlue.main,
              },

              '&:last-child': {
                '.MuiTableCell-root': {
                  borderBottom: 0,
                },
              },
            },

            '.MuiTableCell-root': {
              '--text-color': theme.palette.white.main,
              borderBottom: `1px solid ${theme.palette.indigoRainbow.main}`,
              color: theme.palette.coolGrey.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 500,
              lineHeight: 1.4,
              whiteSpace: 'nowrap',
              textOverflow: 'ellipsis',
              overflow: 'hidden',
              padding: theme.spacing(0.5, 0.75),

              '&.MuiTableCell-head, &.MuiTableCell-head:first-child, &.MuiTableCell-head:last-child': {
                backgroundColor: theme.palette.cetaceanBlue.main,
                color: theme.palette.coolGrey.main,
                fontWeight: 400,

                svg: {
                  fill: theme.palette.white.main,
                },
              },

              '.MuiStack-root': {
                '--icon-img-width': theme.spacing(1.125),
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'row',
                gap: theme.spacing(0.5),

                svg: {
                  width: 'var(--icon-img-width)',
                  height: 'var(--icon-img-width)',
                  fill: theme.palette.caribbeanGreen.main,
                },

                img: {
                  width: 'var(--icon-img-width)',
                  height: 'var(--icon-img-width)',
                  objectFit: 'cover',
                  objectPosition: 'center',
                },
              },

              '&:first-child': {
                color: theme.palette.white.main,

                '.MuiStack-root': {
                  justifyContent: 'flex-start',
                },
              },

              '&:last-child': {
                backgroundColor: theme.palette.indigoRainbow.main,
                color: theme.palette.caribbeanGreen.main,
              },
            },
          },
        },
      },
    },
  },
}));

export default ScoreCardWrapper;
