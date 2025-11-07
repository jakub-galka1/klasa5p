import React from 'react';
import styled from "styled-components";

const StylowanyPrzycisk = styled.button`
  background-color: #4f46e5;
  color: white;
  border-radius: 10px;
  display: block;
  margin: 0 auto;
`;
const StyledButton = () => {
    return (
        <div>
            <StylowanyPrzycisk>Przycisk stylowany</StylowanyPrzycisk>
        </div>
    );
};

export default StyledButton;