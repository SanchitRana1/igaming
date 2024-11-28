/* eslint-disable jsx-a11y/control-has-associated-label */
import React, { useState } from 'react';
import { Grid } from '@mui/material';
import CreateDispute from './Components/CreateDispute';
import './DisputeResolution.scss';
import DisputeList from './Components/DisputeList';
import DisputeResolutionDetail from './Components/index';
// import DisputeResolutionDetail from './Components/index';

const DisputeResolution = () => {
	const [tabToShow, setTabToShow] = useState('');
	// eslint-disable-next-line no-unused-vars
	const [numberOfRecords, setNumberOfRecords] = useState(10);
	const [id, setId] = useState(null);

	const getPageToShow = () => {
		switch (tabToShow) {
			case 'create':
				return <CreateDispute setTabToShow={setTabToShow} />;

			case 'details':
				return (
					<DisputeResolutionDetail
						setTabToShow={setTabToShow}
						id={id}
						setId={setId}
					/>
				);

			default:
				return (
					<DisputeList setTabToShow={setTabToShow} id={id} setId={setId} />
				);
		}
	};

	return <Grid className="profile-card-wrap ">{getPageToShow()}</Grid>;
};

export default React.memo(DisputeResolution);
