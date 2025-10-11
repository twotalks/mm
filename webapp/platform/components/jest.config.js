// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

/** @type {import('jest').Config} */

const config = {
    moduleDirectories: ['src', 'node_modules'],
    testEnvironment: 'jsdom',
    testPathIgnorePatterns: ['/node_modules/', '/.rollup.cache/', '/dist/'],
    clearMocks: true,
    moduleNameMapper: {
        '^@2chats/(components)$': '<rootDir>/../platform/$1/src',
        '^@2chats/(client)$': '<rootDir>/../platform/$1/src',
        '^@2chats/(types)/(.*)$': '<rootDir>/../platform/$1/src/$2',
        '^.+\\.(css|scss)$': 'identity-obj-proxy',
    },
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
    setupFilesAfterEnv: ['<rootDir>/setup_jest.ts'],
};

module.exports = config;
