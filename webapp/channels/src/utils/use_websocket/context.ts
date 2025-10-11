// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React from 'react';

import type {WebSocketClient} from '@2chats/client';

export const WebSocketContext = React.createContext<WebSocketClient>(null!);
