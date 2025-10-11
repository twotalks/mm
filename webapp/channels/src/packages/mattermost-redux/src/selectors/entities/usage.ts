// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import type {CloudUsage} from '@2chats/types/cloud';
import type {GlobalState} from '@2chats/types/store';

export function getUsage(state: GlobalState): CloudUsage {
    return state.entities.usage;
}
