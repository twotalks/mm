// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React from 'react';

import type {UserPropertyField} from '@2chats/types/properties';
import type {UserProfile} from '@2chats/types/users';

import ExternalLink from 'components/external_link';

type Props = {
    attribute: UserPropertyField;
    userProfile: UserProfile;
}

const ProfilePopoverUrl = ({attribute, userProfile}: Props) => {
    const url = userProfile.custom_profile_attributes?.[attribute.id] as string;

    if (!url) {
        return null;
    }

    return (
        <div
            title={url}
            className='user-profile-popover__url'
        >
            <i
                className='icon icon-url-outline'
                aria-hidden='true'
                data-testid='url-icon'
            />
            <ExternalLink
                location='profile_popover_url'
                href={url}
            >
                {url}
            </ExternalLink>
        </div>
    );
};

export default ProfilePopoverUrl;
