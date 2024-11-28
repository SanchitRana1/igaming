import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { BalanceProfileIcon } from 'components/ui-kit/Icons/iconComponents/BalanceProfileIcon';
// import { goldICon } from 'components/ui-kit/Icons/png/index'
import { LOADER_HANDLER_TYPES, ROUTE_PATHS } from 'constants/index';
import Loader from 'components/ui-kit/Loader/index';
import VerificationLabelInfo from './VerificationLabelInfo';
import VerificationBoxInfo from './VerificationBoxInfo';
import { getDocumentInfoStart, getDocumentLableStart, uploadDocumentStart } from "../../../redux-saga/redux/userProfile/index";

const Verification = () => {
	// const labels = useSelector(
	// 	(state) => state.user.verificationLabels?.documentLabels
	// );
	// const {
	// 	[LOADER_HANDLER_TYPES.content]: isGetLoading,
	// 	[LOADER_HANDLER_TYPES.submit]: isSubmitLoading,
	// } = useSelector((state) => state.loader);
	// const documents = useSelector(
	// 	(state) => state.user.verificationUserDocument?.documents
	// );

	const {documentLableData , documentLableLoading , documentInfo   } = useSelector(
		(state) => state.sportbook.userProfile
	);



	const { userInfo } = useSelector((state) => state?.sportbook?.userInfo) 
	const [imgDoc, setImageDoc] = useState(null);
	const [isverification , setIsVerification] = useState(false)
	const [selectedTab, setSelectedTab] = useState(null);

	const { pathname } = useLocation();
	const { t } = useTranslation();
	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(getDocumentLableStart());
		dispatch(getDocumentInfoStart());
	}, []);


	useEffect(() => {
		if (documentLableData?.length > 0) {
			setSelectedTab(documentLableData?.[0]?.name);
			// need to resolve 	 	
		}
	}, [documentLableData]);
	const onChangeTabToggler = (item) => {
		setSelectedTab(item?.name);
		setIsVerification(true)
	};
	
	const onUpdateVerification = () => {
		// const data = {};
		// data[`${selectedTab}`] = imgDoc[selectedTab];
		// data.labelId = imgDoc?.labelData?.id;
		// data.userId = documentInfo?.[0]?.userId
		const formData = new FormData();
		// const selectTabName = selectedTab;
		formData.append('file', imgDoc[selectedTab]);
		formData.append('labelId', imgDoc?.labelData?.id);
		formData.append('userId', userInfo?.id);
		dispatch(
			uploadDocumentStart({ "data": formData})
		);
	};

	return (
		<div
			className={`tab-pane fade  ${
				pathname === ROUTE_PATHS.VERIFICATION ? 'show active' : ''
			}`}
			id="v-pills-verification"
			role="tabpanel"
			aria-labelledby="v-pills-verification-tab"
		>
			<div className="profile-tab-content-wrap">
				<div className="profile-heading mt-1 mb-1  d-flex align-items-center justify-content-between">
					<h4 className="m-0">
						<BalanceProfileIcon /> {t('verification')} &nbsp; :  &nbsp; &nbsp;
						
						 {userInfo?.kycStatus === "0" && "Pending"} 
						  {userInfo?.kycStatus === "1" && "Approved"} 
						  { userInfo?.kycStatus === "2"  && "Rejected" }
					</h4>
				</div>
				{documentLableLoading ? (
					<Loader variant={LOADER_HANDLER_TYPES.content} />
				) : (
					<>
						<div className="balance-tabs">
							<VerificationLabelInfo
								labels={documentLableData}
								t={t}
								selectedTab={selectedTab}
								onChangeTabToggler={onChangeTabToggler}
								setImageDoc={setImageDoc}
								documents={documentInfo}
							/>
						</div>
						<div className="profile-card-wrap">
							{ !isverification ?  <VerificationBoxInfo
								labels={documentLableData}
								selectedTab={selectedTab}
								documents={documentInfo}
								imgDoc={imgDoc}
								setImageDoc={setImageDoc}
								onUpdateVerification={onUpdateVerification}
								t={t}
							/>: <Loader setIsVerification={setIsVerification} isverification variant={LOADER_HANDLER_TYPES.verification} />}
						</div>
					</>
				)}
			</div>
		</div>
	);
};

export default React.memo(Verification);
