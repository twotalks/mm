// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import {connect} from 'react-redux';
import {bindActionCreators} from 'redux';
import type {Dispatch} from 'redux';

import type {Post} from '@2chats/types/posts';

import {getChannel} from '2chats-redux/selectors/entities/channels';
import {getCurrentUserId} from '2chats-redux/selectors/entities/common';
import {getConfig, getLicense} from '2chats-redux/selectors/entities/general';
import {getPost} from '2chats-redux/selectors/entities/posts';
import {getBool} from '2chats-redux/selectors/entities/preferences';
import {getCurrentTimezone} from '2chats-redux/selectors/entities/timezone';

import {openShowEditHistory} from 'actions/views/rhs';

import type {Props as TimestampProps} from 'components/timestamp/timestamp';

import {Preferences} from 'utils/constants';
import {isPostOwner, canEditPost} from 'utils/post_utils';

import type {GlobalState} from 'types/store';

import PostEditedIndicator from './post_edited_indicator';

type OwnProps = {
    postId?: string;
    editedAt?: number;
}

type StateProps = {
    postOwner?: boolean;
    isMilitaryTime: boolean;
    timeZone?: string;
    post?: Post;
    canEdit: boolean;
}

type DispatchProps = {
    actions: {
        openShowEditHistory: (post: Post) => void;
    };
}

export type Props = OwnProps & StateProps & DispatchProps;

function mapStateToProps(state: GlobalState, ownProps: OwnProps): StateProps {
    const currentUserId = getCurrentUserId(state);
    const post = ownProps.postId ? getPost(state, ownProps.postId) : undefined;
    const license = getLicense(state);
    const config = getConfig(state);
    const channel = getChannel(state, post?.channel_id || '');

    const timeZone: TimestampProps['timeZone'] = getCurrentTimezone(state);
    const postOwner = post ? isPostOwner(state, post) : undefined;

    const isMilitaryTime = getBool(state, Preferences.CATEGORY_DISPLAY_SETTINGS, Preferences.USE_MILITARY_TIME, false);
    const canEdit = post ? canEditPost(state, post, license, config, channel, currentUserId) : false;
    return {isMilitaryTime, timeZone, postOwner, post, canEdit};
}

function mapDispatchToProps(dispatch: Dispatch) {
    return {
        actions: bindActionCreators({
            openShowEditHistory,
        }, dispatch),
    };
}

export default connect<StateProps, DispatchProps, OwnProps, GlobalState>(mapStateToProps, mapDispatchToProps)(PostEditedIndicator);
