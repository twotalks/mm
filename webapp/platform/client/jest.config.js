// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

/** @type {import('jest').Config} */

module.exports = {
    moduleNameMapper: {
        '^@2chats/types/(.*)$': '<rootDir>/../types/src/$1',
    },
    setupFiles: ['<rootDir>/setup_jest.ts'],
};
