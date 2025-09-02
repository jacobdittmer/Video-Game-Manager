// Import React Bootstrap components for styling
import { Card, Col, Row } from "react-bootstrap";
// Import React hooks for managing component state
import { useEffect, useState } from "react";

// Import React Router components for navigation
import { Link } from "react-router-dom";
// Import our custom components
import GameCard from "../components/GameCard";

// Define the Game interface for TypeScript
interface Game {
  id: number;
  title: string;
  description: string;
  isFavorite: boolean;
  imgUrl: string;
}

// HomePage component - the main landing page
function HomePage() {
  // State to store the featured recipes
  const [featuredRecipes, setFeaturedRecipes] = useState<Game[]>([]);

  // State to track if we're loading the recipes
  const [isLoading, setIsLoading] = useState(true);

  // State to store any error messages
  const [error, setError] = useState("");

  // useEffect hook runs when the component mounts (first loads)
  useEffect(() => {
    // Function to fetch recipes from the API
    const fetchFeaturedRecipes = async () => {
      try {
        // Make API call to get all recipes
        const response = await fetch(
          "https://68a35f4ac5a31eb7bb201d1c.mockapi.io/games"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch games");
        }

        const allRecipes = await response.json();
        // Take only the first 3 recipes to feature on the home page
        const featured = allRecipes.slice(0, 3);
        setFeaturedRecipes(featured);
      } catch (err) {
        setError("Failed to load featured games");
        console.error("Error fetching games:", err);
      } finally {
        setIsLoading(false);
      }
    };

    // Call the function to fetch recipes
    fetchFeaturedRecipes();
  }, []); // Empty dependency array means this effect runs only once when component mounts

  // Function to handle favorite toggle for featured recipes
  const handleFavoriteToggle = async (
    gameId: number,
    isFavorite: boolean
  ) => {
    try {
      // Make API call to update favorite status
      const response = await fetch(
        `https://68af8db1b91dfcdd62bc8eca.mockapi.io/recipies/${gameId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...featuredRecipes.find((r) => r.id === gameId),
            isFavorite,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update favorite status");
      }

      // Update the local state to reflect the change
      setFeaturedRecipes((prev) =>
        prev.map((game) =>
          game.id === gameId ? { ...game, isFavorite } : game
        )
      );
    } catch (err) {
      console.error("Error updating favorite status:", err);
    }
  };

  return (
    // Main content for the home page
    <>
      {/* Hero section with welcome message */}
      <Row className="mb-5">
        <Col>
          <Card className="text-center bg-primary text-white">
            <Card.Body className="py-5">
              <h1 className="display-4 mb-3"> Welcome to Your Nintendo 64 Games Manager</h1>
              <p className="lead mb-4">
                Discover, create, and organize your favorite games in one
                place.
              </p>
              <Link to="/recipes" className="btn btn-light btn-lg">
                Explore All Games
              </Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Featured recipes section */}
      <Row className="mb-4">
        <Col>
          <h2 className="mb-4">Featured Games</h2>

          {/* Show error message if there's an error */}
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          {/* Show featured recipes if loaded successfully */}
          {!isLoading && !error && (
            <Row xs={1} md={3} className="g-4">
              {featuredRecipes.map((game) => (
                <Col key={game.id}>
                  <GameCard
                    game={game}
                    onFavoriteToggle={handleFavoriteToggle}
                  />
                </Col>
              ))}
            </Row>
          )}

          {/* Show message if no recipes are available */}
          {!isLoading && !error && featuredRecipes.length === 0 && (
            <div className="text-center py-5">
              <p className="text-muted">No recipes available yet.</p>
              <Link to="/recipes" className="btn btn-primary">
                View All Recipes
              </Link>
            </div>
          )}
        </Col>
      </Row>

      {/* Features section */}
      <Row className="mb-5">
        <Col>
          <h2 className="mb-4">Why Choose Game Manager?</h2>
          <Row xs={1} md={3} className="g-4">
            <Col>
              <Card className="h-100 text-center">
                <Card.Body>
                  <h3 className="h5">📝 Easy Tracking</h3>
                  <p className="text-muted">
                    Create and save your favorite games with our simple form.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col>
              <Card className="h-100 text-center">
                <Card.Body>
                  <h3 className="h5">❤️ Favorite Games</h3>
                  <p className="text-muted">
                    Mark your favorite games with a heart icon. Quickly find
                    and access your most-loved games
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col>
              <Card className="h-100 text-center">
                <Card.Body>
                  <h3 className="h5">📱 Responsive Design</h3>
                  <p className="text-muted">
                    Access your games on any device. Our app works perfectly
                    on desktop, tablet, and mobile.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
}

export default HomePage;