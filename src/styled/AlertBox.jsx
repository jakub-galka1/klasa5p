import React from 'react';
import styled from "styled-components";

const AlertBox1 = styled.p`
  background-color: ${(props) => (props.bg == "success" ? "green" : (props.bg == "error" ? red : (props.bg == "info" ? "grey" : "")))};
;
`;
const AlertBox = () => {
    return (
        <div>
            <AlertBox1 type="success"  />
            <AlertBox1 type="error" />
        </div>
    );
};

export default AlertBox;