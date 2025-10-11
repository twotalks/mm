// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import type {ConnectedProps} from 'react-redux';
import {connect} from 'react-redux';

import {getAllGroupsForReferenceByName} from '2chats-redux/selectors/entities/groups';
import {getTeammateNameDisplaySetting} from '2chats-redux/selectors/entities/preferences';
import {getCurrentUserId, getUsersByUsername} from '2chats-redux/selectors/entities/users';

import type {GlobalState} from 'types/store';

import {getMissingMentionedUsers} from './actions';
import AtMention from './at_mention';

function mapStateToProps(state: GlobalState) {
    return {
        currentUserId: getCurrentUserId(state),
        teammateNameDisplay: getTeammateNameDisplaySetting(state),
        usersByUsername: getUsersByUsername(state),
        groupsByName: getAllGroupsForReferenceByName(state),
    };
}

const mapDispatchToProps = {
    getMissingMentionedUsers,
};

const connector = connect(mapStateToProps, mapDispatchToProps);
export type PropsFromRedux = ConnectedProps<typeof connector>;

export default connector(AtMention);
