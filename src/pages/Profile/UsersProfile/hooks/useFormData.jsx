import React, { useMemo } from 'react';
import PrivateData from '../PrivateData';
import ChangePassword from '../ChangePassword';
import Address from '../Address';
import ProfilePicture from '../ProfilePicture';	

const useFormData = () => {
	const tabsData = useMemo(
		() => [
			{
				name: 'Account Info',
				content: () => <PrivateData />,
			},
			{
				name: 'Change Password',
				content: () => <ChangePassword />,
			},
			{
				name: 'Address',
				content: () => <Address />,
			},
			{
				name: 'Profile Picture',
				content: () => <ProfilePicture />
			}
		],
		[]
	);
	return tabsData;
};

export default useFormData;
