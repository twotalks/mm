// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import type {ConnectedProps} from 'react-redux';
import {connect} from 'react-redux';
import {bindActionCreators} from 'redux';
import type {Dispatch} from 'redux';

import type {Channel} from '@2chats/types/channels';
import type {UserProfile as UserProfileType} from '@2chats/types/users';

import {fetchRemoteClusterInfo} from '2chats-redux/actions/shared_channels';
import {getTheme} from '2chats-redux/selectors/entities/preferences';
import {getRemoteDisplayName} from '2chats-redux/selectors/entities/shared_channels';
import {getUser, makeGetDisplayName} from '2chats-redux/selectors/entities/users';

import type {GlobalState} from 'types/store';

import UserProfile from './user_profile';

export type OwnProps = {
    userId: UserProfileType['id'];
    overwriteName?: string;
    overwriteIcon?: string;
    disablePopover?: boolean;
    displayUsername?: boolean;
    colorize?: boolean;
    hideStatus?: boolean;
    channelId?: Channel['id'];
}

function makeMapStateToProps() {
    const getDisplayName = makeGetDisplayName();

    return (state: GlobalState, ownProps: OwnProps) => {
        const user = getUser(state, ownProps.userId);
        const theme = getTheme(state);
        let remoteNames: string[] = [];

        if (user?.remote_id) {
            const remoteDisplayName = getRemoteDisplayName(state, user.remote_id);
            if (remoteDisplayName) {
                remoteNames = [remoteDisplayName];
            }
        }

        return {
            displayName: getDisplayName(state, ownProps.userId, true),
            user,
            theme,
            isShared: Boolean(user && user.remote_id),
            remoteNames,
        };
    };
}

const mapDispatchToProps = (dispatch: Dispatch) => ({
    actions: bindActionCreators({
        fetchRemoteClusterInfo,
    }, dispatch),
});

const connector = connect(makeMapStateToProps, mapDispatchToProps);

export type PropsFromRedux = ConnectedProps<typeof connector>;

export default connector(UserProfile);
