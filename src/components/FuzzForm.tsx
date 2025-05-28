import React, { useState } from 'react';

const FuzzForm: React.FC = () => {
    const [inputValue, setInputValue] = useState('');

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(event.target.value);
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        // Handle form submission logic here
        console.log('Submitted:', inputValue);
        setInputValue('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="fuzz-input">Submit a new item:</label>
            <input
                type="text"
                id="fuzz-input"
                value={inputValue}
                onChange={handleChange}
                required
            />
            <button type="submit">Submit</button>
        </form>
    );
};

export default FuzzForm;