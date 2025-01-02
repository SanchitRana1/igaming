import axiosClient from '../index';

export default class metamaskService {

	static getMetamaskUser(payload) {
		return axiosClient
			.post('/user/metamask/getNonce', payload)
			.then(({ data }) => data)
			.catch((error) => {
				if (error.data) {
					return { error: error.data };
				}
				return {
					error,
				};
			});
	}

	static verifyMetamaskSignature(payload) {
		return axiosClient
			.post('/user/metamask/verifySignature', payload)
			.then(({ data }) => data)
			.catch((error) => {
				if (error.data) {
					return { error: error.data };
				}
				return {
					error,
				};
			});
	}
}
