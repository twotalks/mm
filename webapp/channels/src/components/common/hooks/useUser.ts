// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import type {UserProfile} from '@2chats/types/users';

import {getMissingProfilesByIds} from '2chats-redux/actions/users';
import {getUser} from '2chats-redux/selectors/entities/users';

import {makeUseEntity} from './useEntity';

export const useUser = makeUseEntity<UserProfile>({
    name: 'useUser',
    fetch: (userId) => getMissingProfilesByIds([userId]),
    selector: (state, userId) => getUser(state, userId),
});
