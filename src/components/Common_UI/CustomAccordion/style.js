import { Accordion, styled } from '@mui/material';

const AccordionWrapper = styled(Accordion)(({ theme }) => ({
  backgroundColor: theme.palette.oxfordBlue.main,
  borderRadius: `${theme.spacing(0.5)} !important`,
  boxShadow: 'none',
  overflow: 'hidden',
  margin: theme.spacing(0.75, 0),

  '&:first-child': {
    marginTop: theme.spacing(0),
  },

  '&:last-child': {
    marginBottom: theme.spacing(0),
  },

  '.accordion-header': {
    minHeight: 'unset',
    backgroundColor: theme.palette.tertiary.main,
    justifyContent: 'space-between',
    padding: theme.spacing(0.75, 1),

    '.MuiAccordionSummary-content': {
      width: `calc(100% - ${theme.spacing(1.75)})`,
      flexGrow: 'unset',
      margin: theme.spacing(0),

      '.title-text': {
        width: '100%',
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 600,
        lineHeight: 1.4,
        textTransform: 'capitalize',
      },

      '.count-chip': {
        width: 'fit-content',
        minWidth: theme.spacing(1.25),
        minHeight: theme.spacing(1.25),
        backgroundColor: `rgba(${theme.palette.warning.lightOpacity}, 0.35)`,
        border: `1px solid ${theme.palette.warning.light}`,
        borderRadius: theme.spacing(1.5),
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.75),
        fontWeight: 500,
        lineHeight: 1,
        textAlign: 'center',
        whiteSpace: 'nowrap',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: theme.spacing(0.125, 0.5),
        marginLeft: 'auto',
      },
    },

    '.MuiAccordionSummary-expandIconWrapper': {
      width: theme.spacing(0.75),
      height: theme.spacing(0.75),
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
      top: '50%',
      right: theme.spacing(1),
      transform: 'translateY(-50%) rotate(0deg)',

      span: {
        width: 'inherit',
        height: 'inherit',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      },

      svg: {
        width: 'inherit',
        height: 'inherit',
        fill: theme.palette.white.main,
      },
    },

    '&.Mui-expanded': {
      minHeight: 'unset',

      '.MuiAccordionSummary-expandIconWrapper': {
        transform: 'translateY(-50%) rotate(180deg)',
      },
    },
  },

  '.accordion-body': {
    borderTop: `1px solid ${theme.palette.policeBlue.main}`,
    padding: theme.spacing(0.75),
    overflow: 'hidden',
    minWidth: 0,
  },

  '&.Mui-expanded': {
    margin: theme.spacing(0.75, 0),
  },
}));

export default AccordionWrapper;
