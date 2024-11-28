import React from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
// import { userLogout } from 'redux-thunk/thunk/auth.thunk';
// import { setUserBonus } from 'redux-thunk/redux/slices/bonus.slice';
import { LogoutProfileIcon } from 'components/ui-kit/Icons/iconComponents/LogoutProfileIcon';
import './profile.scss';
import { profileSidebarOptions } from 'constants/profile';
import { logoutStart } from '../../redux-saga/redux/authentication/index';

const Profile = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleLogOut = () => {
    if (window?.sbIframe) window?.sbIframe?.killIframeSession();
    dispatch(logoutStart());
    navigate('/');
    // localStorage.clear();
    // dispatch(setUserBonus([]));
  };

  return (
    <div className="container">
      <div className="profile-wrap">
        <div className="d-xl-flex align-items-start">
          <div
            className="nav flex-xl-column nav-pills profile-tabs me-3 gap-2"
            id="v-pills-tab"
            role="tablist"
            aria-orientation="vertical"
          >
            {profileSidebarOptions.map(
              ({ path, Icon, name, isLogout = false, isActive }) =>
                !isLogout ? (
                  isActive && (
                    <button
                      key={`profileSidebarOptions ${name}`}
                      className={`nav-link ${path.includes(pathname) ? 'active' : ''
                        }`}
                      id={`v-pills-${name.toLowerCase()}-tab`}
                      data-bs-toggle="pill"
                      data-bs-target={`#v-pills-${name.toLowerCase()}`}
                      type="button"
                      onClick={() => {
                        navigate(path[0]);
                      }}
                      role="tab"
                      aria-controls={`v-pills-${name.toLowerCase()}`}
                      aria-selected="true"
                    >
                      <Icon />
                      <span style={{ whiteSpace: 'nowrap' }}>{t(name)}</span>
                    </button>
                  )
                ) : (
                  <button
                    className="nav-link"
                    type="button"
                    onClick={handleLogOut}
                  >
                    <LogoutProfileIcon />
                    <span>{t('accountMenuLogout')}</span>
                  </button>
                )
            )}
          </div>
          <div className="tab-content w-100" id="v-pills-tabContent">
            {profileSidebarOptions.map(
              ({ path, Component, name, isLogout = false, isActive }) =>
                !isLogout &&
                isActive && (
                  <div
                    id={`v-pills-${name.toLowerCase()}`}
                    role="tabpanel"
                    aria-labelledby={`v-pills-${name.toLowerCase()}-tab`}
                    className={`tab-pane fade  ${path.includes(pathname) ? 'show active' : ''
                      }`}
                  >
                    <Component />
                  </div>
                )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(Profile);
