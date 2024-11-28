import styled from '@emotion/styled';
import { Box } from '@mui/material';
// import img from '../../assets/images/Homepage-banner.png'

export const StyledTournament = styled(Box)(({ theme }) => ({
	'& .tournament-card-wrap': {
		padding: '0 4px',
		marginBottom: '10px',
		'& .tournament-card': {
			background: 'var(--sidebar-bg)',
			borderWidth: '6px 0 0 0',
			// border: `1px solid ${theme.palette.colors.filterBorder}`,
			borderRadius: '12px',
			backdropFilter: 'blur(2px)',
			padding: '16px',
			height: '100%',
			cursor: 'pointer',
			transition: '0.15s ease-out 0s',
			'& .tournament-status': {
				background: 'var(--secondaryRadialBtn)',
				position: 'absolute',
				color: 'var(--black)',
				top: '12px',
				right: '12px',
				padding: '2px 12px',
				fontSize: '12px',
				height: 'auto',
				'& span': {
					padding: 0,
				},
			},
			'&.active-tournament': {
				// borderColor: theme.palette.colors.tournamentActive,
				'& .tournament-status': {
					// background: theme.palette.colors.tournamentActive,
				},
				// '& .tournament-details': {
				//   padding:theme.spacing(1),
				//   [theme.breakpoints.down('md')]: {
				//     padding:theme.spacing(0.625),
				//   },

				// }
			},
			'&.upcoming-tournament': {
				// borderColor: theme.palette.colors.formBorder,
				'& .tournament-status': {
					// background: theme.palette.colors.formBorder,
				},
			},
			[theme.breakpoints.down('md')]: {
				flexDirection: 'column',
			},
			'& .tournament-img': {
				height: '100%',
				width: '100%',
				borderRadius: '12px',
				overflow: 'hidden',
				position: 'relative',
				paddingBottom: '60%',
				[theme.breakpoints.down('md')]: {
					marginBottom: '16px',
					marginRight: '0',
				},
				'& > img': {
					width: '100%',
					height: '100%',
					position: 'absolute',
					left: 0,
					inset: '0',
					top: 0,
				},
				'& .tournament-date': {
					background: 'var(--secondaryRadialBtn)',
					position: 'absolute',
					bottom: '0',
					width: '100%',
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-between',
					padding: '4px 10px',
					'& .MuiTypography-root': {
						display: 'flex',
						alignItems: 'center',
						margin: '0',
						fontWeight: '400',
						color: 'var(--black)',
						'& img': {
							filter: 'invert(1)',
						},

						[theme.breakpoints.down('sm')]: {
							fontSize: '12px',
						},
						'&.tournament-date-right': {
							gap: '6px',
						},
					},
					'& .MuiTypography-body1': {
						fontWeight: '400',
						fontSize: '12px',
						margin: '0',

						[theme.breakpoints.down('xlg')]: {
							fontSize: '12px',
						},
					},
					[theme.breakpoints.down('sm')]: {
						flexDirection: 'column',
					},
				},
			},
			'& .tournament-details': {
				padding: theme.spacing(1),
				[theme.breakpoints.down('md')]: {
					textAlign: 'center',
				},

				'& .MuiTypography-h5': {
					// color: theme.palette.colors.navbarTextHover,
					fontWeight: '400',
					fontSize: '24px',
					marginBottom: '10px',
					width: '100%',
					paddingRight: '10px',
					overflow: 'hidden',
					textOverflow: 'ellipsis',
					whiteSpace: 'nowrap',
					textTransform: 'capitalize',
					// [theme.breakpoints.up('xl')]: {
					//   fontSize: theme.spacing(2),
					// },
					[theme.breakpoints.down('xl')]: {
						fontSize: '16px',
					},

					[theme.breakpoints.down('sm')]: {
						textAlign: 'center',
						width: '100%',
					},
				},
				'& .MuiTypography-body1': {
					fontWeight: '700',
					fontSize: '14px',
					margin: '4px 0',

					'&.tournament-closed': {
						color: 'red',
						fontWeight: '700',
						marginLeft: '5px',
						fontSize: '14px',
						display: 'flex',
						alignItems: 'center',
					},
				},
				// '& .btn-primary': {
				//   minHeight: theme.spacing(2),
				//   padding: theme.spacing(0.313, 0.625),
				//   fontSize:"12px",
				//   margin: theme.spacing(0.625, 0.313, 0, 0),
				// },
				'& .tournament-details-card': {
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-between',
					'&  .MuiTypography-h5': {
						margin: '0',
						color: '#fff',
						fontWeight: '500',
						fontSize: '14px',
					},
					'& .MuiTypography-h4': {
						fontWeight: '700',
						fontSize: '18px',
						// color: theme.palette.colors.activeNav,
						// fontFamily: theme.typography.fontFamilyOne,

						[theme.breakpoints.down('lg')]: {
							textAlign: 'left',
							fontSize: '16px',
						},
					},
				},
				'& .start-date-time-wrap': {
					'& .tournament-date': {
						background: 'var(--active-bg) !important',
						borderRadius: '8px',
						padding: '3px 12px',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'space-between',
						margin: '8px 0',
						'& .MuiTypography-root': {
							display: 'flex',
							alignItems: 'center',
							margin: '0',
							fontWeight: '500',
							fontSize: '12px',
							// [theme.breakpoints.down('xlg')]: {
							//   fontSize:theme.spacing(0.75),
							// },
							'&.tournament-date-right': {
								gap: '5px',
							},
						},
					},
				},
			},
			'&:hover': {
				// background: theme.palette.colors.tournamentActiveCard,
			},
			'& .tournament-btn-wrap': {
				gap: '12px',
				marginTop: theme.spacing(1),
				[theme.breakpoints.down('sm')]: {
					flexDirection: 'column',
				},
				'& .MuiButtonBase-root, & span': {
					width: '100%',
					[theme.breakpoints.down('sm')]: {
						fontSize: '12px',
					},
				},
				'& .MuiTypography-body1': {
					width: '100%',
					margin: '0',
				},
				'& .MuiButtonBase-root': {
					'&.Mui-disabled': {
						padding: '4px 12px',
					},
				},
			},
			'& .btn-secondary': {
				background: 'transparent',
				border: ' 1px solid var(--secondry-border)',
				boxShadow: 'none',
				color: '#fff',
			},
			'& .btn': {
				width: '100%',
			},
		},
		' .slick-list': {
			paddingLeft: '0px!important',
		},
	},
}));
