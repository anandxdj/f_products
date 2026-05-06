# Components

## [[ProductList]]
Fetches and displays a list of products from the FreeAPI. Handles sorting logic.

### State
- `products`: Array of product objects.
- `loading`: Boolean for fetch state.
- `error`: String for error messages.
- `sortBy`: String for current sort criteria.

## [[ProductModal]]
A pop-up component that displays detailed product information.

### Props
- `product`: Object containing all product details.
- `onClose`: Function to close the modal.

### State
- `selectedImage`: The image currently being displayed in the main gallery.

### Features
- **Image Gallery:** A main view with a thumbnail strip for switching between images.
- **Detailed Info:** Displays brand, rating, description, and price.
- **Click-to-Dismiss:** Closes when clicking the backdrop or the close button.
