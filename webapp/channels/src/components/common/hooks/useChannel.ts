// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import type {Channel} from '@2chats/types/channels';

import {fetchMissingChannels} from '2chats-redux/actions/channels';
import {getChannel} from '2chats-redux/selectors/entities/channels';

import {makeUseEntity} from 'components/common/hooks/useEntity';

export const useChannel = makeUseEntity<Channel>({
    name: 'useChannel',
    fetch: (channelId: string) => fetchMissingChannels([channelId]),
    selector: getChannel,
});
