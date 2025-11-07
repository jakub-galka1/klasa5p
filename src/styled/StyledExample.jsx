import React from 'react';
import styled from "styled-components";

const StyledHeader = styled.h1`
    color: hotpink;
    text-transform: capitalize;
    text-align: center;
`;
const StyledExample = () => {
    return (
        <div>
            <StyledHeader>to jest styled</StyledHeader>
        </div>
    );
};

export default StyledExample;