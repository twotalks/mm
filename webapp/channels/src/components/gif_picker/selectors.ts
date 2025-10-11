// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import {GiphyFetch} from '@giphy/js-fetch-api';

import {createSelector} from '2chats-redux/selectors/create_selector';
import {getConfig} from '2chats-redux/selectors/entities/general';

import type {GlobalState} from 'types/store';

export const getGiphyFetchInstance: (state: GlobalState) => GiphyFetch | null = createSelector(
    'getGiphyFetchInstance',
    (state) => getConfig(state).GiphySdkKey,
    (giphySdkKey) => {
        if (giphySdkKey) {
            const giphyFetch = new GiphyFetch(giphySdkKey);
            return giphyFetch;
        }

        return null;
    },
);
