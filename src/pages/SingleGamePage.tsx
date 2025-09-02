import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Spinner, Alert, Card, Button } from "react-bootstrap";

// Game type definition
interface Game {
  id: number;
  title: string;
  description: string;
  isFavorite: boolean;
  imgUrl: string;
}

function SingleGamePage() {
  const { id } = useParams<{ id: string }>(); // Get the game id from the URL
  const [game, setGame] = useState<Game | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchGame = async () => {
      try {
        const response = await fetch(
          `https://68a35f4ac5a31eb7bb201d1c.mockapi.io/api/v1/games/${id}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch game details");
        }

        const data = await response.json();
        setGame(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchGame();
  }, [id]);

  if (loading) {
    return (
      <Container className="mt-4 text-center">
        <Spinner animation="border" />
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-4">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  if (!game) {
    return (
      <Container className="mt-4">
        <Alert variant="warning">Game not found.</Alert>
        <Button as={Link} to="/games" variant="secondary">
          Back to All Games
        </Button>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Card>
        {game.imgUrl && (
          <Card.Img
            variant="top"
            src={game.imgUrl}
            alt={game.title}
            style={{ maxHeight: "400px", objectFit: "cover" }}
          />
        )}
        <Card.Body>
          <Card.Title>{game.title}</Card.Title>
          <Card.Text>{game.description}</Card.Text>

          <p>
            <strong>Favorite:</strong>{" "}
            {game.isFavorite ? "⭐ Yes" : "No"}
          </p>

          <Button as={Link} to="/games" variant="secondary" className="me-2">
            Back to All Games
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default SingleGamePage;