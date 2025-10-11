// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

/// <reference types="cypress" />

declare namespace Cypress {
    type AdminConfig = import('@2chats/types/config').AdminConfig;
    type AnalyticsRow = import('@2chats/types/admin').AnalyticsRow;
    type Bot = import('@2chats/types/bots').Bot;
    type BotPatch = import('@2chats/types/bots').BotPatch;
    type Channel = import('@2chats/types/channels').Channel;
    type ClusterInfo = import('@2chats/types/admin').ClusterInfo;
    type Client = import('./client-impl').E2EClient;
    type ClientLicense = import('@2chats/types/config').ClientLicense;
    type ChannelMembership = import('@2chats/types/channels').ChannelMembership;
    type ChannelType = import('@2chats/types/channels').ChannelType;
    type IncomingWebhook = import('@2chats/types/integrations').IncomingWebhook;
    type OutgoingWebhook = import('@2chats/types/integrations').OutgoingWebhook;
    type Permissions = string[];
    type PluginManifest = import('@2chats/types/plugins').PluginManifest;
    type PluginsResponse = import('@2chats/types/plugins').PluginsResponse;
    type PreferenceType = import('@2chats/types/preferences').PreferenceType;
    type Product = import('@2chats/types/cloud').Product;
    type Role = import('@2chats/types/roles').Role;
    type Scheme = import('@2chats/types/schemes').Scheme;
    type Session = import('@2chats/types/sessions').Session;
    type Subscription = import('@2chats/types/cloud').Subscription;
    type Team = import('@2chats/types/teams').Team;
    type TeamMembership = import('@2chats/types/teams').TeamMembership;
    type TermsOfService = import('@2chats/types/terms_of_service').TermsOfService;
    type UserProfile = import('@2chats/types/users').UserProfile;
    type UserStatus = import('@2chats/types/users').UserStatus;
    type UserCustomStatus = import('@2chats/types/users').UserCustomStatus;
    type UserAccessToken = import('@2chats/types/users').UserAccessToken;
    type DeepPartial = import('@2chats/types/utilities').DeepPartial;
    type Group = import('@2chats/types/groups').Group;
    interface Chainable {
        tab: (options?: {shift?: boolean}) => Chainable<JQuery>;
    }
}
