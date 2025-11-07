import React from 'react';

const List = () => {
    const fruits = ["banan","jabłko","kiwi","mango ☠️☠️☠️☠️"];
    return (
        <div>
            <ul>
                {
                    fruits.map(frjut => <li>{frjut}</li>)
                }
            </ul>

        </div>
    );
};

export default List;