// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import type {Channel} from '@2chats/types/channels';
import type {ClientConfig} from '@2chats/types/config';
import type {Post} from '@2chats/types/posts';
import type {UserProfile} from '@2chats/types/users';

import {createSelector} from '2chats-redux/selectors/create_selector';
import {getCurrentUser} from '2chats-redux/selectors/entities/common';
import {getConfig} from '2chats-redux/selectors/entities/general';
import {getPost} from '2chats-redux/selectors/entities/posts';
import {moveThreadsEnabled} from '2chats-redux/selectors/entities/preferences';
import {getCurrentUserId, getCurrentUserRoles} from '2chats-redux/selectors/entities/users';

import {arePreviewsCollapsed} from 'selectors/preferences';
import {getGlobalItem} from 'selectors/storage';

import {StoragePrefixes} from 'utils/constants';

import type {GlobalState} from 'types/store';
import type {EditingPostDetails} from 'types/store/views';

export function getIsPostBeingEdited(state: GlobalState, postId: string) {
    return state.views.posts.editingPost.postId === postId && state.views.posts.editingPost.show;
}
export function getIsPostBeingEditedInRHS(state: GlobalState, postId: string) {
    const editingPost = getEditingPostDetailsAndPost(state);

    return editingPost.isRHS && editingPost.postId === postId && state.views.posts.editingPost.show;
}

export function getPostEditHistory(state: GlobalState): Post[] {
    return state.entities.posts.postEditHistory;
}

export const getEditingPostDetailsAndPost = createSelector(
    'getEditingPostDetailsAndPost',
    (state: GlobalState) => state.views.posts.editingPost,
    (state: GlobalState) => getPost(state, state.views.posts.editingPost.postId),
    (editingPost, post) => {
        const editingPostDetailsAndPost: EditingPostDetails & {post: Post} = {
            ...editingPost,
            post,
        };

        return editingPostDetailsAndPost;
    },
);

export function isEmbedVisible(state: GlobalState, postId: string) {
    const currentUserId = getCurrentUserId(state);
    const previewCollapsed = arePreviewsCollapsed(state);

    return getGlobalItem(state, StoragePrefixes.EMBED_VISIBLE + currentUserId + '_' + postId, !previewCollapsed);
}

export function isInlineImageVisible(state: GlobalState, postId: string, imageKey: string) {
    const currentUserId = getCurrentUserId(state);
    const imageCollapsed = arePreviewsCollapsed(state);

    return getGlobalItem(state, StoragePrefixes.INLINE_IMAGE_VISIBLE + currentUserId + '_' + postId + '_' + imageKey, !imageCollapsed);
}

export function makeCanWrangler() {
    return createSelector(
        'makeCanWrangler',
        getConfig,
        getCurrentUser,
        getCurrentUserRoles,
        moveThreadsEnabled,
        (_state: GlobalState, channelType: Channel['type']) => channelType,
        (_state: GlobalState, _channelType: Channel['type'], replyCount: number) => replyCount,
        (config: Partial<ClientConfig>, user: UserProfile, userRoles: string, enabled: boolean, channelType: Channel['type'], replyCount: number) => {
            if (!enabled) {
                return false;
            }
            const {
                WranglerPermittedWranglerRoles,
                WranglerAllowedEmailDomain,
                WranglerMoveThreadMaxCount,
                WranglerMoveThreadFromPrivateChannelEnable,
                WranglerMoveThreadFromDirectMessageChannelEnable,
                WranglerMoveThreadFromGroupMessageChannelEnable,
            } = config;

            let permittedUsers: string[] = [];
            if (WranglerPermittedWranglerRoles && WranglerPermittedWranglerRoles !== '') {
                permittedUsers = WranglerPermittedWranglerRoles?.split(',');
            }

            let allowedEmailDomains: string[] = [];
            if (WranglerAllowedEmailDomain && WranglerAllowedEmailDomain !== '') {
                allowedEmailDomains = WranglerAllowedEmailDomain?.split(',') || [];
            }

            if (permittedUsers.length > 0 && !userRoles.includes('system_admin')) {
                const roles = userRoles.split(' ');
                const hasRole = roles.some((role) => permittedUsers.includes(role));
                if (!hasRole) {
                    return false;
                }
            }

            if (allowedEmailDomains?.length > 0) {
                if (!user.email || !allowedEmailDomains.includes(user.email.split('@')[1])) {
                    return false;
                }
            }

            if (Number(WranglerMoveThreadMaxCount) < replyCount) {
                return false;
            }

            if (channelType === 'P' && WranglerMoveThreadFromPrivateChannelEnable === 'false') {
                return false;
            }

            if (channelType === 'D' && WranglerMoveThreadFromDirectMessageChannelEnable === 'false') {
                return false;
            }

            if (channelType === 'G' && WranglerMoveThreadFromGroupMessageChannelEnable === 'false') {
                return false;
            }

            return true;
        },
    );
}
