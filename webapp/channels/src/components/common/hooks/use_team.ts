// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import type {Team} from '@2chats/types/teams';

import {getTeam as getTeamAction} from '2chats-redux/actions/teams';
import {getTeam as getTeamSelector} from '2chats-redux/selectors/entities/teams';

import {makeUseEntity} from 'components/common/hooks/useEntity';

export const useTeam = makeUseEntity<Team>({
    name: 'useTeam',
    fetch: getTeamAction,
    selector: getTeamSelector,
});
