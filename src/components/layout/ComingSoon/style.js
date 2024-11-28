import styled from 'styled-components';

export const ComingSoonContainer = styled.div`
	.coming-soon-container {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		height: 500px;
		background: linear-gradient(45deg, #2f4451, #000000);
		background-size: 400% 400%;
		animation: GradientBackground 10s ease infinite;
	}

	@keyframes GradientBackground {
		0% {
			background-position: 0% 50%;
		}
		50% {
			background-position: 100% 50%;
		}
		100% {
			background-position: 0% 50%;
		}
	}

	.coming-soon-heading {
		font-size: 3rem;
		color: #fff;
		text-align: center;
		animation: TextAnimation 2s ease-in-out infinite;
		text-shadow: var(--text-shadow);
	}

	@keyframes TextAnimation {
		0% {
			transform: scale(1);
		}
		50% {
			transform: scale(1.1);
		}
		100% {
			transform: scale(1);
		}
	}
`;
