import './SortBar.css'

// Props interface for SortBar component
interface SortBarProps {
    onSort(sortBy: string, order: string): void  // Callback function for when sort option is selected
}

// Reusable sort bar component for sorting products by different criteria
export default function SortBar(props: SortBarProps) {

    // Handle sort option selection
    function handleSortChange(e: React.ChangeEvent<HTMLSelectElement>) {
        // Split the selected value (e.g., "price-asc") into sortBy and order
        const [sortBy, order] = e.target.value.split('-')
        // Call parent's callback with the sort parameters
        props.onSort(sortBy, order)
    }

    return (
        <div className="SortBar">
            <select 
                className="sort-select" 
                onChange={handleSortChange}
                defaultValue=""  // Default to placeholder option
            >
                {/* Placeholder option that cannot be selected */}
                <option value="" disabled>Sort by...</option>
                
                {/* Category sorting options */}
                <option value="category-asc">Category (A-Z)</option>
                <option value="category-desc">Category (Z-A)</option>
                
                {/* Price sorting options */}
                <option value="price-asc">Price (Low to High)</option>
                <option value="price-desc">Price (High to Low)</option>
                
                {/* Rating sorting options */}
                <option value="rating-desc">Rating (Highest First)</option>
                <option value="rating-asc">Rating (Lowest First)</option>
            </select>
        </div>
    )
}
