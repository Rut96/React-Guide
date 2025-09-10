import { useEffect } from "react";

// Custom hook to update the browser tab title
// This hook helps manage the document title for different pages in the application
export default function useTitle(title: string): void {
    useEffect(() => {
        // Update the browser tab title
        document.title = title;
    }, [title]); // Include 'title' in dependency array to update when title changes
}
