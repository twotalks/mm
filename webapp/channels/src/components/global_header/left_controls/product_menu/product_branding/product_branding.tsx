// Copyright (c) 2015-present 2CHATS, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React from 'react';
import styled from 'styled-components';

import {useCurrentProduct} from 'utils/products';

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

const ProductBranding = (): JSX.Element => {
    const currentProduct = useCurrentProduct();

    return (
        <ProductBrandingContainer tabIndex={-1}>
            <ProductBrandingLogo 
                src='/images/Logo-compact.png' 
                alt='2CHATS Logo'
            />
            <h1 className='sr-only'>
                {currentProduct ? currentProduct.switcherText : '2CHATS'}
            </h1>
            <ProductBrandingHeading>
                {currentProduct ? currentProduct.switcherText : '2CHATS'}
            </ProductBrandingHeading>
        </ProductBrandingContainer>
    );
};

export default ProductBranding
