// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import {batchActions} from 'redux-batched-actions';

import type {ServerError} from '@2chats/types/errors';

import {UserTypes} from '2chats-redux/action_types';
import {logError} from '2chats-redux/actions/errors';
import {loadRolesIfNeeded} from '2chats-redux/actions/roles';
import {Client4} from '2chats-redux/client';

import type {ActionFuncAsync} from 'types/store';

export function login(loginId: string, password: string, mfaToken = ''): ActionFuncAsync {
    return async (dispatch) => {
        dispatch({type: UserTypes.LOGIN_REQUEST, data: null});

        try {
            // This is partial user profile we recieved when we login. We still need to make getMe for complete user profile.
            const loggedInUserProfile = await Client4.login(loginId, password, mfaToken);

            dispatch(
                batchActions([
                    {
                        type: UserTypes.LOGIN_SUCCESS,
                    },
                    {
                        type: UserTypes.RECEIVED_ME,
                        data: loggedInUserProfile,
                    },
                ]),
            );

            dispatch(loadRolesIfNeeded(loggedInUserProfile.roles.split(' ')));
        } catch (error) {
            dispatch({
                type: UserTypes.LOGIN_FAILURE,
                error,
            });
            dispatch(logError(error as ServerError));
            return {error};
        }

        return {data: true};
    };
}

export function loginWithDesktopToken(token: string): ActionFuncAsync {
    return async (dispatch) => {
        dispatch({type: UserTypes.LOGIN_REQUEST, data: null});

        try {
            // This is partial user profile we recieved when we login. We still need to make getMe for complete user profile.
            const loggedInUserProfile = await Client4.loginWithDesktopToken(token);

            dispatch(
                batchActions([
                    {
                        type: UserTypes.LOGIN_SUCCESS,
                    },
                    {
                        type: UserTypes.RECEIVED_ME,
                        data: loggedInUserProfile,
                    },
                ]),
            );

            dispatch(loadRolesIfNeeded(loggedInUserProfile.roles.split(' ')));
        } catch (error) {
            dispatch({
                type: UserTypes.LOGIN_FAILURE,
                error,
            });
            dispatch(logError(error as ServerError));
            return {error};
        }

        return {data: true};
    };
}

export function loginById(id: string, password: string): ActionFuncAsync {
    return async (dispatch) => {
        dispatch({type: UserTypes.LOGIN_REQUEST, data: null});

        try {
            const loggedInUserProfile = await Client4.loginById(id, password, '');

            dispatch(
                batchActions([
                    {
                        type: UserTypes.LOGIN_SUCCESS,
                    },
                    {
                        type: UserTypes.RECEIVED_ME,
                        data: loggedInUserProfile,
                    },
                ]),
            );

            dispatch(loadRolesIfNeeded(loggedInUserProfile.roles.split(' ')));
        } catch (error) {
            dispatch({
                type: UserTypes.LOGIN_FAILURE,
                error,
            });
            dispatch(logError(error as ServerError));
            return {error};
        }

        return {data: true};
    };
}
