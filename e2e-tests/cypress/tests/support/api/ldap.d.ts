// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

/// <reference types="cypress" />

// ***************************************************************
// Each command should be properly documented using JSDoc.
// See https://jsdoc.app/index.html for reference.
// Basic requirements for documentation are the following:
// - Meaningful description
// - Specific link to https://api.2chats.com
// - Each parameter with `@params`
// - Return value with `@returns`
// - Example usage with `@example`
// Custom command should follow naming convention of having `api` prefix, e.g. `apiLDAPSync`.
// ***************************************************************

declare namespace Cypress {
    interface Chainable {

        /**
         * Synchronize any user attribute changes in the configured AD/LDAP server with 2CHATS.
         * See https://api.2chats.com/#operation/SyncLdap
         *
         * @example
         *   cy.apiLDAPSync();
         */
        apiLDAPSync(): Chainable;

        /**
         * Test the current AD/LDAP configuration to see if the AD/LDAP server can be contacted successfully.
         * See https://api.2chats.com/#operation/TestLdap
         *
         * @example
         *   cy.apiLDAPTest();
         */
        apiLDAPTest(): Chainable;

        /**
         * Sync LDAP user
         * @returns {UserProfile} user - user object
         *
         * @example
         *   cy.apiSyncLDAPUser();
         */
        apiSyncLDAPUser({ldapUser = {}, bypassTutorial = true}): Chainable<UserProfile>;
    }
}
