import { Chip, styled } from '@mui/material';

const ChipWrapper = styled(Chip)(({ theme }) => ({
  margin: theme.spacing(0),

  '&.MuiChip-root': {
    width: 'fit-content',
    height: 'unset',
    minHeight: theme.spacing(2.125),
    borderRadius: theme.spacing(2.125),
    border: `1px solid`,
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
    transition: '200ms all ease-in-out',

    '.MuiChip-avatar': {
      width: theme.spacing(1),
      height: theme.spacing(1),
    },

    '.MuiChip-label': {
      fontSize: theme.spacing(0.875),
      fontWeight: 400,
      lineHeight: 1.3,
      padding: theme.spacing(0, 0.75),
    },

    svg: {
      width: theme.spacing(1),
      height: theme.spacing(1),

      '&.MuiChip-icon': {
        marginLeft: theme.spacing(0.625),
        marginRight: theme.spacing(0),
      },

      '&.MuiChip-deleteIcon': {
        marginLeft: theme.spacing(0),
        marginRight: theme.spacing(0.625),
      },
    },

    img: {
      width: theme.spacing(1),
      height: theme.spacing(1),
      borderRadius: '100%',
      fontSize: theme.spacing(0.75),
      objectFit: 'cover',
      objectPosition: 'center',
      marginLeft: theme.spacing(0.625),
      marginRight: theme.spacing(0),
    },

    // PRIMARY CHIP START
    '&.primary-chip': {
      '--primary-chip-text': theme.palette.white.main,
      backgroundColor: `rgba(${theme.palette.primary.mainOpacity}, 0.25)`,
      borderColor: theme.palette.primary.main,

      '.MuiChip-label': {
        color: 'var(--primary-chip-text)',
      },

      '.MuiChip-icon': {
        fill: 'var(--primary-chip-text)',
      },

      '.MuiChip-deleteIcon': {
        fill: theme.palette.danger.main,
      },

      '&:hover': {
        backgroundColor: `rgba(${theme.palette.primary.mainOpacity}, 0.35)`,
      },
    },

    // SECONDARY CHIP START
    '&.secondary-chip': {
      '--secondary-chip-text': theme.palette.white.main,
      backgroundColor: `rgba(${theme.palette.secondary.mainOpacity}, 0.25)`,
      borderColor: theme.palette.secondary.main,

      '.MuiChip-label': {
        color: 'var(--secondary-chip-text)',
      },

      '.MuiChip-icon': {
        fill: 'var(--secondary-chip-text)',
      },

      '.MuiChip-deleteIcon': {
        fill: theme.palette.danger.main,
      },

      '&:hover': {
        backgroundColor: `rgba(${theme.palette.secondary.mainOpacity}, 0.35)`,
      },
    },

    // TERTIARY CHIP START
    '&.tertiary-chip': {
      '--tertiary-chip-text': theme.palette.white.main,
      backgroundColor: `rgba(${theme.palette.tertiary.mainOpacity}, 0.25)`,
      borderColor: theme.palette.tertiary.main,

      '.MuiChip-label': {
        color: 'var(--tertiary-chip-text)',
      },

      '.MuiChip-icon': {
        fill: 'var(--tertiary-chip-text)',
      },

      '.MuiChip-deleteIcon': {
        fill: theme.palette.danger.main,
      },

      '&:hover': {
        backgroundColor: `rgba(${theme.palette.tertiary.mainOpacity}, 0.35)`,
      },
    },

    // QUATERNARY CHIP START
    '&.quaternary-chip': {
      '--quaternary-chip-text': theme.palette.white.main,
      backgroundColor: `rgba(${theme.palette.cetaceanBlue.mainOpacity}, 0.25)`,
      borderColor: theme.palette.cetaceanBlue.main,

      '.MuiChip-label': {
        color: 'var(--quaternary-chip-text)',
      },

      '.MuiChip-icon': {
        fill: 'var(--quaternary-chip-text)',
      },

      '.MuiChip-deleteIcon': {
        fill: theme.palette.danger.main,
      },

      '&:hover': {
        backgroundColor: `rgba(${theme.palette.cetaceanBlue.mainOpacity}, 0.35)`,
      },
    },

    // TEXT CHIP START
    '&.text-chip': {
      '--text-chip-text': theme.palette.white.main,
      minHeight: 'unset',
      backgroundColor: 'transparent',
      borderColor: 'transparent',

      '.MuiChip-label': {
        color: 'var(--text-chip-text)',
      },

      '.MuiChip-icon': {
        fill: 'var(--text-chip-text)',
      },

      '.MuiChip-deleteIcon': {
        fill: theme.palette.danger.main,
      },

      '&:hover': {
        backgroundColor: `rgba(${theme.palette.white.mainOpacity}, 0.35)`,
      },
    },

    // OUTLINE CHIP START
    '&.outline-chip': {
      '--outline-chip-text': theme.palette.white.main,
      backgroundColor: 'transparent',
      borderColor: theme.palette.white.main,

      '.MuiChip-label': {
        color: 'var(--outline-chip-text)',
      },

      '.MuiChip-icon': {
        fill: 'var(--outline-chip-text)',
      },

      '.MuiChip-deleteIcon': {
        fill: theme.palette.danger.main,
      },

      '&:hover': {
        backgroundColor: `rgba(${theme.palette.brightGray.mainOpacity}, 0.35)`,
      },
    },

    // DEFAULT CHIP START
    '&.default-chip': {
      '--default-chip-text': theme.palette.white.main,
      backgroundColor: `rgba(${theme.palette.white.mainOpacity}, 0.25)`,
      borderColor: 'var(--default-chip-text)',

      '.MuiChip-label': {
        color: 'var(--default-chip-text)',
      },

      '.MuiChip-icon': {
        fill: 'var(--default-chip-text)',
      },

      '.MuiChip-deleteIcon': {
        fill: theme.palette.danger.main,
      },

      '&:hover': {
        backgroundColor: `rgba(${theme.palette.white.mainOpacity}, 0.35)`,
      },
    },
  },
}));

export default ChipWrapper;
