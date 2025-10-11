// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import type {GlobalState} from '@2chats/types/store';

export function getDisplayableErrors(state: GlobalState) {
    return state.errors.filter((error) => error.displayable);
}
