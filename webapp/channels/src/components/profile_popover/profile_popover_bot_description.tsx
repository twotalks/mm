// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React from 'react';

import type {UserProfile} from '@2chats/types/users';

type Props = {
    botDescription: UserProfile['bot_description'];
}

const ProfilePopoverBotDescription = ({
    botDescription,
}: Props) => {
    return (
        <p
            className='user-profile-popover__non-heading'
            title={botDescription}
        >
            {botDescription}
        </p>
    );
};

export default ProfilePopoverBotDescription;
