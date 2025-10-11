// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import type {ComponentProps} from 'react';
import {connect} from 'react-redux';
import {bindActionCreators} from 'redux';
import type {Dispatch} from 'redux';

import type {AppBinding} from '@2chats/types/apps';
import type {Post} from '@2chats/types/posts';

import {Permissions} from '2chats-redux/constants';
import {AppBindingLocations} from '2chats-redux/constants/apps';
import {appsEnabled} from '2chats-redux/selectors/entities/apps';
import {getChannel} from '2chats-redux/selectors/entities/channels';
import {isMarketplaceEnabled, getFeatureFlagValue} from '2chats-redux/selectors/entities/general';
import {haveICurrentTeamPermission} from '2chats-redux/selectors/entities/roles';
import {getCurrentTeamId} from '2chats-redux/selectors/entities/teams';
import {getCurrentUser} from '2chats-redux/selectors/entities/users';
import {isCombinedUserActivityPost} from '2chats-redux/utils/post_list';
import {isSystemMessage} from '2chats-redux/utils/post_utils';
import {isSystemAdmin} from '2chats-redux/utils/user_utils';

import {makeFetchBindings, postEphemeralCallResponseForPost, handleBindingClick, openAppsModal} from 'actions/apps';
import {openModal} from 'actions/views/modals';
import {getIsMobileView} from 'selectors/views/browser';

import type {GlobalState} from 'types/store';

import ActionsMenu from './actions_menu';
import {makeGetPostOptionBinding} from './selectors';

type Props = {
    post: Post;
    handleCardClick?: (post: Post) => void;
    handleDropdownOpened: (open: boolean) => void;
    isMenuOpen: boolean;
    location?: ComponentProps<typeof ActionsMenu>['location'];
};

const emptyBindings: AppBinding[] = [];

const getPostOptionBinding = makeGetPostOptionBinding();

const fetchBindings = makeFetchBindings(AppBindingLocations.POST_MENU_ITEM);

function mapStateToProps(state: GlobalState, ownProps: Props) {
    const {post} = ownProps;

    const systemMessage = isSystemMessage(post);
    const channel = getChannel(state, post.channel_id);
    const sharedChannelsPluginsEnabled = getFeatureFlagValue(state, 'EnableSharedChannelsPlugins') === 'true';

    const apps = appsEnabled(state);
    const showBindings = apps && !systemMessage && !isCombinedUserActivityPost(post.id);
    let appBindings: AppBinding[] | null = emptyBindings;
    if (showBindings) {
        appBindings = getPostOptionBinding(state, ownProps.location);
    }
    const currentUser = getCurrentUser(state);
    const isSysAdmin = isSystemAdmin(currentUser.roles);

    const pluginItemsVisible = !channel?.shared || sharedChannelsPluginsEnabled;

    return {
        appBindings,
        appsEnabled: apps,
        pluginMenuItemComponents: pluginItemsVisible ? state.plugins.components.PostDropdownMenuItem : [],
        isSysAdmin,
        pluginMenuItems: pluginItemsVisible ? state.plugins.components.PostDropdownMenu : [],
        teamId: getCurrentTeamId(state),
        isMobileView: getIsMobileView(state),
        canOpenMarketplace: (
            isMarketplaceEnabled(state) &&
            haveICurrentTeamPermission(state, Permissions.SYSCONSOLE_WRITE_PLUGINS)
        ),
    };
}

function mapDispatchToProps(dispatch: Dispatch) {
    return {
        actions: bindActionCreators({
            handleBindingClick,
            fetchBindings,
            openModal,
            openAppsModal,
            postEphemeralCallResponseForPost,
        }, dispatch),
    };
}

export default connect(mapStateToProps, mapDispatchToProps)(ActionsMenu);
