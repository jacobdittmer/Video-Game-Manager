// Import React Bootstrap components for styling
import { Alert, Button, Form, Modal } from "react-bootstrap";

// Import React hooks for managing component state
import { useState } from "react";

// Define the props interface for TypeScript
interface NewGameModalProps {
  show: boolean; // Whether the modal is visible
  onHide: () => void; // Function to close the modal
}

// NewRecipeModal component for creating new recipes
function NewGameModal({ show, onHide }: NewGameModalProps) {
  // State to store the form data
  // We use an object to store all the recipe fields
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    imgUrl: "",
  });

  // State to track if we're currently saving the recipe (for loading state)
  const [isLoading, setIsLoading] = useState(false);

  // State to store any error messages
  const [error, setError] = useState("");

  // Function to handle form input changes
  // This updates the formData state when user types in any field
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev, // Keep all existing values
      [name]: value, // Update only the changed field
    }));
  };

  // Function to handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent the default form submission behavior

    // Reset error state
    setError("");
    setIsLoading(true);

    try {
      // Make API call to create new recipe
      const response = await fetch(
        "https://68a35f4ac5a31eb7bb201d1c.mockapi.io/games",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            // Add some default values
            isFavorite: false,
            createdAt: new Date().toISOString(),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to create recipe");
      }

      // Reset form and close modal on success
      setFormData({
              title: "",
              description: "",
              imgUrl: ""
      });
      onHide();

      // Refresh the page to show the new recipe
      window.location.reload();
    } catch (err) {
      setError("Failed to create game. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // Modal component that can be shown/hidden
    <Modal show={show} onHide={onHide} size="lg">
      {/* Modal header with title and close button */}
      <Modal.Header closeButton>
        <Modal.Title>Add Another Game</Modal.Title>
      </Modal.Header>

      {/* Modal body contains the form */}
      <Modal.Body>
        {/* Show error message if there's an error */}
        {error && <Alert variant="danger">{error}</Alert>}

        {/* Form for creating new recipe */}
        <Form onSubmit={handleSubmit}>
          {/* Recipe title field */}
          <Form.Group className="mb-3">
            <Form.Label>Game Title</Form.Label>
            <Form.Control
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
              placeholder="Enter game title"
            />
          </Form.Group>

          {/* Recipe description field */}
          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={3}
              placeholder="Brief description of the game"
            />
          </Form.Group>

          {/* Recipe image URL field */}
          <Form.Group className="mb-3">
            <Form.Label>Image URL</Form.Label>
            <Form.Control
              type="url"
              name="imgUrl"
              value={formData.imgUrl}
              onChange={handleInputChange}
              placeholder="https://example.com/best_game_ever"
            />
            <Form.Text className="text-muted">
              Optional: Add a URL to an image of your game
            </Form.Text>
          </Form.Group>
        </Form>
      </Modal.Body>

      {/* Modal footer with action buttons */}
      <Modal.Footer>
        {/* Cancel button - closes the modal */}
        <Button variant="secondary" onClick={onHide}>
          Cancel
        </Button>

        {/* Save button - submits the form */}
        <Button variant="primary" onClick={handleSubmit} disabled={isLoading}>
          {isLoading ? "Saving..." : "Save Game"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default NewGameModal;
