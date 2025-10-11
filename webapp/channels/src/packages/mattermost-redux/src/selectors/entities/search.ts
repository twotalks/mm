// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import type {GlobalState} from '@2chats/types/store';

import {createSelector} from '2chats-redux/selectors/create_selector';
import {getMyGroupMentionKeys} from '2chats-redux/selectors/entities/groups';
import {getCurrentTeamId} from '2chats-redux/selectors/entities/teams';
import {getCurrentUserMentionKeys} from '2chats-redux/selectors/entities/users';
import type {UserMentionKey} from '2chats-redux/selectors/entities/users';

export const getCurrentSearchForCurrentTeam: (state: GlobalState) => string = createSelector(
    'getCurrentSearchForCurrentTeam',
    (state: GlobalState) => state.entities.search.current,
    getCurrentTeamId,
    (current, teamId) => {
        return current[teamId];
    },
);

export const getAllUserMentionKeys: (state: GlobalState) => UserMentionKey[] = createSelector(
    'getAllUserMentionKeys',
    getCurrentUserMentionKeys,
    (state: GlobalState) => getMyGroupMentionKeys(state, false),
    (userMentionKeys, groupMentionKeys) => {
        return userMentionKeys.concat(groupMentionKeys);
    },
);

export const getSearchTruncationInfo = (state: GlobalState) => {
    return state.entities.search.truncationInfo;
};

export const isSearchTruncated = (state: GlobalState, searchType: 'posts' | 'files'): boolean => {
    const truncationInfo = getSearchTruncationInfo(state);
    return Boolean(truncationInfo && truncationInfo[searchType] > 0);
};
