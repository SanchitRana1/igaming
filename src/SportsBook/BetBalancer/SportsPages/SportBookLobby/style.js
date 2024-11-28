import styled from 'styled-components';

export const SportsBookContainer = styled.div`
	.page-container.sidebar-close {
		page-container sidebar-close {
			max-width: 1880px;
		}
	}

	.sports-custom-spacer {
		max-width: 100%;
		padding: 10px 0 0 0;
		margin-top: 3.75rem;
		@media screen and (max-width: 767px) {
			padding: 0 !important;
		}
	}

	.betslipSection {
		position: fixed;
		bottom: 0;
		right: 16px;
		transition: all 0.5s ease-in-out;
        z-index: 9;
	}
	.betslip-close {
		height: 0;
	}
`;
