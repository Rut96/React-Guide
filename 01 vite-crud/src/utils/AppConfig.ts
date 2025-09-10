// Configuration class using Singleton pattern
// This manages all API URLs and configuration settings for the application
class AppConfig {
	// Base URL from environment variables (defined in .env file)
	// import.meta.env is Vite's way to access environment variables
	private readonly baseUrl = import.meta.env.VITE_API_URL;
	
	// Complete URL for products API endpoint
	public readonly productsUrl = this.baseUrl + "products";
}

// Export a single instance (Singleton pattern)
// This ensures the same configuration is used throughout the app
export const appConfig = new AppConfig();