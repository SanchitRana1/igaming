import { getAuthToken } from 'helpers/cookie.helpers';

const checkPermission = () => {
	if (!('serviceWorker' in navigator)) {
		console.log('Service Worker: No service worker compatibility in browser');
        return false;
	} return true;
};

const registerWorker = async () => {
	if (navigator.serviceWorker) {
        const registeredWorker = await navigator.serviceWorker
		.register('/notification_service_worker.js')
		.then((registration) => {
			console.log('Service Worker registered:', registration);

			// Pass environment variables or configuration to the service worker
			registration.update().then(() => {
		registration?.active?.postMessage && registration?.active?.postMessage({
					type: 'INITIALIZE',
					config: {
						apiKey: process.env.REACT_APP_USER_API_URL,
						publicKey: process.env.REACT_APP_PUBLIC_VAPID_KEY,
						token: getAuthToken(),
					},
				});
			});
		})
		.catch((error) => {
			console.error('Service Worker registration failed:', error);
		});
	    return registeredWorker;
    }
};

const requestNotificationPermission = async () => {
	const permission = await Notification.requestPermission();

	if (permission !== 'granted') {
		console.log('Service Worker: Permission not granted');
	}
};

const initialize = async () => {
    if (window?.location?.protocol === 'https:') {
        const permission = checkPermission();
        if (permission) {
            await requestNotificationPermission();
            await registerWorker();
        }
    } else return;
};

export { initialize };
