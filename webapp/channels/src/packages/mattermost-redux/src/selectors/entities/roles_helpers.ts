// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import type {Role} from '@2chats/types/roles';
import type {GlobalState} from '@2chats/types/store';
import type {UserProfile} from '@2chats/types/users';

import {createSelector} from '2chats-redux/selectors/create_selector';
import {getCurrentUser} from '2chats-redux/selectors/entities/common';

export type PermissionsOptions = {
    channel?: string;
    team?: string;
    permission: string;
};

export function getRoles(state: GlobalState) {
    return state.entities.roles.roles;
}

export const getMySystemRoles: (state: GlobalState) => Set<string> = createSelector(
    'getMySystemRoles',
    getCurrentUser,
    (user: UserProfile) => {
        if (user) {
            return new Set<string>(user.roles.split(' '));
        }

        return new Set<string>();
    },
);

export const getMySystemPermissions: (state: GlobalState) => Set<string> = createSelector(
    'getMySystemPermissions',
    getMySystemRoles,
    getRoles,
    (mySystemRoles: Set<string>, allRoles) => {
        return getPermissionsForRoles(allRoles, mySystemRoles);
    },
);

export function haveISystemPermission(state: GlobalState, options: PermissionsOptions) {
    return getMySystemPermissions(state).has(options.permission);
}

export function getPermissionsForRoles(allRoles: Record<string, Role>, roleSet: Set<string>) {
    const permissions = new Set<string>();

    for (const roleName of roleSet) {
        const role = allRoles[roleName];

        if (!role) {
            continue;
        }

        for (const permission of role.permissions) {
            permissions.add(permission);
        }
    }

    return permissions;
}
