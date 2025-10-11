// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import {connect} from 'react-redux';
import {bindActionCreators} from 'redux';
import type {Dispatch} from 'redux';

import {updateUserPassword} from '2chats-redux/actions/users';
import {getPasswordConfig} from '2chats-redux/selectors/entities/general';
import {getCurrentUserId} from '2chats-redux/selectors/entities/users';

import type {GlobalState} from 'types/store';

import ResetPasswordModal from './reset_password_modal';

function mapStateToProps(state: GlobalState) {
    return {
        currentUserId: getCurrentUserId(state),
        passwordConfig: getPasswordConfig(state),
    };
}

function mapDispatchToProps(dispatch: Dispatch) {
    return {
        actions: bindActionCreators({
            updateUserPassword,
        }, dispatch),
    };
}

export default connect(mapStateToProps, mapDispatchToProps)(ResetPasswordModal);
