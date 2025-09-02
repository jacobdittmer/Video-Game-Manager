import { useEffect, useState } from "react";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";
import GameCard from "../components/GameCard"; // Make sure this path is correct

// Define the Game interface
interface Game {
  id: number;
  title: string;
  description: string;
  isFavorite: boolean;
  imgUrl: string;
}

function AllGamesPage() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all games on mount
  useEffect(() => {
    const fetchGames = async () => {
      try {
        const response = await fetch(
          "https://68a35f4ac5a31eb7bb201d1c.mockapi.io/api/v1/games"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch games");
        }

        const data = await response.json();
        setGames(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, []);

  // Toggle favorite status
  const handleFavoriteToggle = async (id: number, isFavorite: boolean) => {
    try {
      const response = await fetch(
        `https://68a35f4ac5a31eb7bb201d1c.mockapi.io/api/v1/games/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ isFavorite }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update favorite status");
      }

      // Update local state without refetching everything
      setGames((prevGames) =>
        prevGames.map((game) =>
          game.id === id ? { ...game, isFavorite } : game
        )
      );
    } catch (err) {
      console.error("Error updating favorite status:", err);
    }
  };

  return (
    <Container className="mt-4">
      <h1 className="mb-4">All Games</h1>

      {/* Loading spinner */}
      {loading && (
        <div className="text-center">
          <Spinner animation="border" />
        </div>
      )}

      {/* Error message */}
      {error && <Alert variant="danger">{error}</Alert>}

      {/* Games grid */}
      {!loading && !error && (
        <Row xs={1} sm={2} md={3} lg={4} className="g-4">
          {games.map((game) => (
            <Col key={game.id}>
              <GameCard game={game} onFavoriteToggle={handleFavoriteToggle} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

export default AllGamesPage;