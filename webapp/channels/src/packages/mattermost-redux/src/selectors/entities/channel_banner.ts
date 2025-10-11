// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import {channelBannerEnabled} from '@2chats/types/channels';
import type {GlobalState} from '@2chats/types/store';

import {General} from '2chats-redux/constants';
import {getChannel, getChannelBanner} from '2chats-redux/selectors/entities/channels';
import {getLicense} from '2chats-redux/selectors/entities/general';

export const selectChannelBannerEnabled = (state: GlobalState): boolean => {
    const license = getLicense(state);
    return license?.SkuShortName === General.SKUEnterpriseAdvanced;
};

export const selectShowChannelBanner = (state: GlobalState, channelId: string): boolean => {
    const enabled = selectChannelBannerEnabled(state);

    if (!enabled) {
        return false;
    }

    const channelBannerInfo = getChannelBanner(state, channelId);
    const channel = getChannel(state, channelId);
    const isValidChannelType = Boolean(channel && (channel.type === General.OPEN_CHANNEL || channel.type === General.PRIVATE_CHANNEL));
    return isValidChannelType && channelBannerEnabled(channelBannerInfo);
};
