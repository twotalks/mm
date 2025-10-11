// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import type {Post} from '@2chats/types/posts';

import {getPostsByIdsBatched} from '2chats-redux/actions/posts';
import {getPost} from '2chats-redux/selectors/entities/posts';

import {makeUseEntity} from './useEntity';

export const usePost = makeUseEntity<Post>({
    name: 'usePost',
    fetch: (postId: string) => getPostsByIdsBatched([postId]),
    selector: getPost,
});
