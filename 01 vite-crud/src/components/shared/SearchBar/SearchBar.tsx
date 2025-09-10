import './SearchBar.css'

// Props interface for SearchBar component
interface SearchBarProps {
    onSearch(searchTerm: string): void    // Callback function called when user types
    placeholder?: string                  // Optional placeholder text for input
}

// Reusable search bar component for filtering/searching products
export default function SearchBar(props: SearchBarProps) {

    // Handle input changes and call parent's onSearch function
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        props.onSearch(e.target.value) // Call parent callback with current input value
    }

    return (
        <div className="search-bar">
            <div className="search-input-container">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search products..."
                    onChange={handleInputChange}  // Trigger search on every keystroke
                />
            </div>
        </div>
    )
}
