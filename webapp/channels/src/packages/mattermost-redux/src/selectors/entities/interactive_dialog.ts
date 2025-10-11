// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import type {ClientConfig} from '@2chats/types/config';
import type {GlobalState} from '@2chats/types/store';

import {createSelector} from '2chats-redux/selectors/create_selector';
import {getConfig} from '2chats-redux/selectors/entities/general';

export const interactiveDialogAppsFormEnabled = createSelector(
    'interactiveDialogAppsFormEnabled',
    (state: GlobalState) => getConfig(state),
    (config: Partial<ClientConfig>) => {
        return config?.FeatureFlagInteractiveDialogAppsForm === 'true';
    },
);
