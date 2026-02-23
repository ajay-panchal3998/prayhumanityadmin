export const customstyle = () => {
    const customStyles = {
        control: (provided, state) => ({
            ...provided,
            backgroundColor: '#333',
            borderColor: state.isFocused ? '#66afe9' : '#555',
            boxShadow: state.isFocused ? '0 0 0 1px #66afe9' : 'none',
            color: '#fff', // Text color
            '&:hover': {
                borderColor: '#66afe9',
            },
        }),
        input: (provided) => ({
            ...provided,
            color: '#fff', // Text color of input
        }),
        placeholder: (provided) => ({
            ...provided,
            color: '#bbb', // Placeholder text color
        }),
        singleValue: (provided) => ({
            ...provided,
            color: '#fff', // Text color for single selected value
        }),
        multiValue: (provided) => ({
            ...provided,
            backgroundColor: '#555', // Background for selected tags
            color: '#fff', // Text color for selected tags
        }),
        multiValueLabel: (provided) => ({
            ...provided,
            color: '#fff', // Text color for selected tags
        }),
        multiValueRemove: (provided) => ({
            ...provided,
            color: '#ccc', // Color for the 'x' button on selected tags
            '&:hover': {
                backgroundColor: '#777',
                color: '#fff',
            },
        }),
        menu: (provided) => ({
            ...provided,
            backgroundColor: '#333', // Dark background for the dropdown menu
            boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.2)', // Shadow for depth
        }),
        option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isFocused
                ? '#555' // Background on hover
                : state.isSelected
                    ? '#666' // Background when selected
                    : '#333', // Default background
            color: '#fff', // Text color
            '&:active': {
                backgroundColor: '#777', // Background on click
            },
        }),
        clearIndicator: (provided) => ({
            ...provided,
            color: '#bbb',
            '&:hover': {
                color: '#fff',
            },
        }),
        dropdownIndicator: (provided) => ({
            ...provided,
            color: '#bbb',
            '&:hover': {
                color: '#fff',
            },
        }),
    };
    return customStyles
}