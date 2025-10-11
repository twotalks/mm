// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React from 'react';
import styled from 'styled-components';

const ProductBrandingContainer = styled.span`
    display: flex;
    align-items: center;
`;

const ProductBrandingLogo = styled.img`
    width: 24px;
    height: 24px;
    object-fit: contain;
`;

const ProductBrandingHeading = styled.span`
    font-family: 'Metropolis';
    font-size: 16px;
    line-height: 24px;
    font-weight: bold;
    margin: 0;
    color: inherit;
    margin-left: 8px;
`;

const ProductBrandingFreeEdition = (): JSX.Element => (
    <ProductBrandingContainer tabIndex={-1}>
        <ProductBrandingLogo 
            src='/images/Logo-compact.png' 
            alt='2CHATS Logo'
        />
        <ProductBrandingHeading>
            2CHATS
        </ProductBrandingHeading>
    </ProductBrandingContainer>
);

export default ProductBrandingFreeEdition
