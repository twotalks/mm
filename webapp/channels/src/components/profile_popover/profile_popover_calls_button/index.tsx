// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import {connect} from 'react-redux';

import {getMyCurrentChannelMembership} from '2chats-redux/selectors/entities/channels';
import {getCurrentUserId} from '2chats-redux/selectors/entities/users';

import type {GlobalState} from 'types/store/index';

import ProfilePopoverCallButton from './profile_popover_call_button';

function mapStateToProps(state: GlobalState) {
    return {
        pluginCallComponents: state.plugins.components.CallButton,
        channelMember: getMyCurrentChannelMembership(state),
        sidebarOpen: state.views.rhs.isSidebarOpen,
        currentUserId: getCurrentUserId(state),
    };
}

export default connect(mapStateToProps)(ProfilePopoverCallButton);
