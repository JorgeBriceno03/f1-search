interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
}

function SearchBar({ value, onChange, placeholder }: SearchBarProps) {

    return (
        <input
            type="search"
            value={value}
            onChange={event => onChange(event.target.value)}
            placeholder={placeholder}
            aria-label={placeholder}
            className="w-full bg-f1-gray border border-gray-700
                       rounded-lg px-4 py-3 outline-none
                       focus:border-f1-red transition-colors"
        />
    );
}

export default SearchBar;