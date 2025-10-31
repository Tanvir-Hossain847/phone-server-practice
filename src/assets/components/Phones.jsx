import React from 'react';
import { useLoaderData } from 'react-router';

const Phones = () => {
    const phones = useLoaderData()
    console.log(phones);
    
    return (
        <div>
            this is phones
        </div>
    );
};

export default Phones;