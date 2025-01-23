import React from 'react';
import { ProfileWrapper } from '../../style';
import { AccountInfoWrapper } from '../style';
import ProfileFields from './ProfileFields';

const AccountInfo = () => (
  <ProfileWrapper>
    <AccountInfoWrapper>
      <ProfileFields />
    </AccountInfoWrapper>
  </ProfileWrapper>
);

export default AccountInfo;
