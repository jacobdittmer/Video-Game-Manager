// Import React Bootstrap components for styling
import { Alert, Col, Row } from "react-bootstrap";
// Import React hooks for managing component state
import { useEffect, useState } from "react";

// Import our custom components
import GameCard from "../components/GameCard";

// Define the Recipe interface for TypeScript
interface Game {
  id: number;
  title: string;
  description: string;
  isFavorite: boolean;
  imgUrl: string;
}

// FavoritesPage component - displays only favorite recipes
function FavoritesPage() {
  // State to store favorite recipes
  const [favoriteGames, setFavoriteGames] = useState<Game[]>([]);

  // State to track if we're loading the recipes
  const [isLoading, setIsLoading] = useState(true);

  // State to store any error messages
  const [error, setError] = useState("");

  // useEffect hook runs when the component mounts (first loads)
  useEffect(() => {
    // Function to fetch favorite recipes from the API
    const fetchFavoriteGames = async () => {
      try {
        // Make API call to get all recipes and filter for favorites
        const response = await fetch(
          "https://68a35f4ac5a31eb7bb201d1c.mockapi.io/api/v1/games"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch recipes");
        }

        const allGames = await response.json();
        // Filter to only show favorite recipes
        const favorites = allGames.filter(
          (game: Game) => game.isFavorite
        );
        setFavoriteGames(favorites);
      } catch (err) {
        setError("Failed to load favorite games");
        console.error("Error fetching favorite games:", err);
      } finally {
        setIsLoading(false);
      }
    };

    // Call the function to fetch favorite recipes
    fetchFavoriteGames();
  }, []); // Empty dependency array means this effect runs only once when component mounts

  // Function to handle favorite toggle for recipes
  const handleFavoriteToggle = async (
    gameId: number,
    isFavorite: boolean
  ) => {
    try {
      // Make API call to update favorite status
      const response = await fetch(
        `https://68a35f4ac5a31eb7bb201d1c.mockapi.io/api/v1/games/${gameId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...favoriteGames.find((r) => r.id === gameId),
            isFavorite,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update favorite status");
      }

      // If recipe is unfavorited, remove it from the favorites list
      if (!isFavorite) {
        setFavoriteGames((prev) =>
          prev.filter((game) => game.id !== gameId)
        );
      } else {
        // If recipe is favorited, update the local state
        setFavoriteGames((prev) =>
          prev.map((game) =>
            game.id === gameId ? { ...game, isFavorite } : game
          )
        );
      }
    } catch (err) {
      console.error("Error updating favorite status:", err);
    }
  };

  return (
    // Main content for the favorites page
    <>
      {/* Page header */}
      <Row className="mb-4">
        <Col>
          <h1 className="mb-3">❤️ My Favorite Games</h1>
          <p className="text-muted">
            Your collection of favorite games. Click the heart icon to remove
            games from favorites.
          </p>
        </Col>
      </Row>

      {/* Favorites grid */}
      <Row>
        <Col>
          {/* Show loading spinner while fetching recipes */}


          {/* Show error message if there's an error */}
          {error && <Alert variant="danger">{error}</Alert>}

          {/* Show favorites if loaded successfully */}
          {!isLoading && !error && (
            <>
              {/* Recipe count */}
              <p className="text-muted mb-4">
                {favoriteGames.length === 0
                  ? "No favorite recipes yet"
                  : `Showing ${favoriteGames.length} favorite game${
                      favoriteGames.length !== 1 ? "s" : ""
                    }`}
              </p>

              {/* Favorites grid */}
              {favoriteGames.length > 0 ? (
                <Row xs={1} md={2} lg={3} className="g-4">
                  {favoriteGames.map((game) => (
                    <Col key={game.id}>
                      <GameCard
                        game={game}
                        onFavoriteToggle={handleFavoriteToggle}
                      />
                    </Col>
                  ))}
                </Row>
              ) : (
                <div className="text-center py-5">
                  <div className="mb-3">
                    <span style={{ fontSize: "4rem" }}>❤️</span>
                  </div>
                  <h3 className="text-muted">No Favorite Games Yet</h3>
                  <p className="text-muted mb-4">
                    Start exploring recipes and click the heart icon to add them
                    to your favorites!
                  </p>
                  <a href="/games" className="btn btn-primary">
                    Browse All Recipes
                  </a>
                </div>
              )}
            </>
          )}
        </Col>
      </Row>
    </>
  );
}

export default FavoritesPage;
