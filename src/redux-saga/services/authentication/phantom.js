import axiosClient from '../index';

export default class phantomService {

	static getPhantomUser(payload) {
		return axiosClient
			.post('/user/phantom/generateSignInData', payload)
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

	static verifyPhantomSignature(payload) {
		return axiosClient
			.post('/user/phantom/verifySignature', payload)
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
