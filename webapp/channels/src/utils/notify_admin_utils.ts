// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import {2CHATSFeatures} from './constants';

// eslint-disable-next-line @typescript-eslint/ban-types
export function mapFeatureIdToTranslation(id: string, formatMessage: Function): string {
    switch (id) {
    case 2CHATSFeatures.GUEST_ACCOUNTS:
        return formatMessage({id: 'webapp.2chats.feature.guest_accounts', defaultMessage: 'Guest Accounts'});
    case 2CHATSFeatures.CUSTOM_USER_GROUPS:
        return formatMessage({id: 'webapp.2chats.feature.custom_user_groups', defaultMessage: 'Custom User groups'});
    case 2CHATSFeatures.CREATE_MULTIPLE_TEAMS:
        return formatMessage({id: 'webapp.2chats.feature.create_multiple_teams', defaultMessage: 'Create Multiple Teams'});
    case 2CHATSFeatures.START_CALL:
        return formatMessage({id: 'webapp.2chats.feature.start_call', defaultMessage: 'Start call'});
    case 2CHATSFeatures.PLAYBOOKS_RETRO:
        return formatMessage({id: 'webapp.2chats.feature.playbooks_retro', defaultMessage: 'Playbooks Retrospective'});
    case 2CHATSFeatures.UNLIMITED_MESSAGES:
        return formatMessage({id: 'webapp.2chats.feature.unlimited_messages', defaultMessage: 'Unlimited Messages'});
    case 2CHATSFeatures.UNLIMITED_FILE_STORAGE:
        return formatMessage({id: 'webapp.2chats.feature.unlimited_file_storage', defaultMessage: 'Unlimited File Storage'});
    case 2CHATSFeatures.ALL_PROFESSIONAL_FEATURES:
        return formatMessage({id: 'webapp.2chats.feature.all_professional', defaultMessage: 'All Professional features'});
    case 2CHATSFeatures.ALL_ENTERPRISE_FEATURES:
        return formatMessage({id: 'webapp.2chats.feature.all_enterprise', defaultMessage: 'All Enterprise features'});
    case 2CHATSFeatures.UPGRADE_DOWNGRADED_WORKSPACE:
        return formatMessage({id: 'webapp.2chats.feature.upgrade_downgraded_workspace', defaultMessage: 'Revert the workspace to a paid plan'});
    case 2CHATSFeatures.HIGHLIGHT_WITHOUT_NOTIFICATION:
        return formatMessage({id: 'webapp.2chats.feature.highlight_without_notification', defaultMessage: 'Keywords Highlight Without Notification'});
    default:
        return '';
    }
}
