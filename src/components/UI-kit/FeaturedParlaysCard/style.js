import { Box, styled } from '@mui/material';

const FeaturedParlaysCardWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),
  '& .MuiCard-root': {
    background: theme.palette.gradientColor.sportsbookCard,
    border: `1px solid ${ theme.palette.border.light }`,
    borderRadius: theme.spacing(0.5),
    boxShadow: theme.customShadows[ 0 ],
    transition: '300ms all',
    '& .MuiSkeleton-root': {
      width: '100%',
      height: '100%',
      display: 'block',
      position: 'relative',
      '&::before': {
        content: '""',
        display: 'block',
        paddingTop: '70.02%',
      },
    },
    '& .MuiCardHeader-root': {
      padding: theme.spacing(0.75, 4.5),
      position: 'relative',
      '& .MuiCardHeader-content': {
        width: '100%',
        flex: 'none',
        '& .MuiCardHeader-title': {
          color: theme.palette.typographyText.textMain,
          fontSize: theme.spacing(0.75),
          fontWeight: '700',
          lineHeight: theme.spacing(1),
          letterSpacing: theme.spacing(0.063),
          textTransform: 'uppercase',
          textAlign: 'center',
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis',
          overflow: 'hidden',
        },
      },
      '& .MuiCardHeader-action': {
        '& .MuiIconButton-root': {
          padding: theme.spacing(0.5),
          position: 'absolute',
          top: theme.spacing(0.25),
          left: theme.spacing(0.75),
          transition: '300ms all',
          '& svg': {
            width: theme.spacing(0.875),
            height: theme.spacing(0.875),
            fill: theme.palette.typographyText.textLight,
            transition: '300ms all',
          },
          '&:hover': {
            '& svg': {
              fill: theme.palette.typographyText.textActive,
            },
          },
          '&:active': {
            transform: 'scale(0.95)',
          },
        },
        '& .MuiButton-root': {
          minWidth: 'unset',
          fontFamily: 'Aeonik-Regular',
          color: theme.palette.typographyText.textLight,
          fontSize: theme.spacing(0.875),
          lineHeight: theme.spacing(1),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'normal',
          gap: theme.spacing(0.5),
          padding: theme.spacing(0.5),
          position: 'absolute',
          top: theme.spacing(0.25),
          right: theme.spacing(0.75),
          transition: '300ms all',
          '& .MuiButton-endIcon': {
            width: theme.spacing(0.75),
            height: theme.spacing(0.75),
            fill: theme.palette.typographyText.textLight,
            margin: theme.spacing(0),
            transition: '300ms all',
          },
          '&:hover': {
            color: theme.palette.typographyText.textActive,
            '& .MuiButton-endIcon': {
              fill: theme.palette.typographyText.textActive,
            },
          },
          '&:active': {
            transform: 'scale(0.95)',
          },
        },
      },
    },
    '& .MuiCardContent-root': {
      padding: theme.spacing(0),
      '& .MuiList-root': {
        margin: theme.spacing(-0.5, 0),
        '& .MuiListItem-root': {
          padding: theme.spacing(0, 1.5),
          margin: theme.spacing(0.75, 0),
          '& .MuiListItemAvatar-root': {
            minWidth: 'unset',
            marginRight: theme.spacing(0.75),
            '& .MuiAvatar-root': {
              width: theme.spacing(1.75),
              height: theme.spacing(1.75),
              backgroundColor: theme.palette.solidColor.transparent,
              borderRadius: theme.spacing(0),
              '& img': {
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'center',
              },
            },
          },
          '& .MuiListItemText-root': {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: theme.spacing(0.75),
            margin: theme.spacing(0),
            '& .MuiListItemText-primary': {
              fontFamily: 'Aeonik-Regular',
              color: theme.palette.typographyText.textMain,
              fontSize: theme.spacing(0.875),
              lineHeight: theme.spacing(1),
            },
            '& .MuiListItemText-secondary': {
              fontFamily: 'Aeonik-Regular',
              color: theme.palette.typographyText.textLight,
              fontSize: theme.spacing(0.875),
              lineHeight: theme.spacing(1),
            },
          },
        },
      },
    },
    '& .MuiCardActions-root': {
      display: 'flex',
      justifyContent: 'center',
      gap: theme.spacing(0.5),
      padding: theme.spacing(0.75, 1.5, 1),
      '& .MuiButtonBase-root': {
        backgroundColor: theme.palette.solidColor.solidColor_03,
        border: `1px solid ${ theme.palette.border.transparent }`,
        borderRadius: theme.spacing(0.5),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        gap: theme.spacing(0.25),
        flex: '1',
        padding: theme.spacing(0.625, 0.5, 0.375, 0.5),
        margin: theme.spacing(0),
        transition: '300ms all',
        '& .MuiTypography-subtitle2': {
          fontFamily: 'Aeonik-Regular',
          color: theme.palette.typographyText.text_01,
          fontSize: theme.spacing(0.875),
          lineHeight: theme.spacing(1),
          letterSpacing: theme.spacing(0.063),
          textAlign: 'center',
          transition: '300ms all',
        },
        '&:hover': {
          border: `1px solid ${ theme.palette.border.border_05 }`,
        },
        '&:active': {
          transform: 'scale(0.95)',
        },
        '&.selected, &.active': {
          backgroundColor: theme.palette.button.main,
          border: `1px solid ${ theme.palette.button.borderMain }`,
          '& .MuiTypography-subtitle2': {
            color: theme.palette.typographyText.textMain,
          },
        },
      },
    },
    '&:hover': {
      '& .MuiCardContent-root': {},
    },
  },
}));

export default FeaturedParlaysCardWrapper;
