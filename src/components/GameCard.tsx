import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

// Define props type
interface Game {
  id: number;
  title: string;
  description: string;
  isFavorite: boolean;
  imgUrl: string;
}

interface GameCardProps {
  game: Game;
  onFavoriteToggle: (id: number, isFavorite: boolean) => void;
}

function GameCard({ game, onFavoriteToggle }: GameCardProps) {
  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={game.imgUrl}
        alt={game.title}
        style={{ objectFit: "cover", height: "200px" }}
      />

      <Card.Body>
        <Card.Title>{game.title}</Card.Title>
        <Card.Text>
          {game.description.length > 100
            ? game.description.substring(0, 100) + "..."
            : game.description}
        </Card.Text>

        {/* Favorite toggle */}
        <Button
          variant={game.isFavorite ? "warning" : "outline-warning"}
          size="sm"
          className="me-2"
          onClick={() => onFavoriteToggle(game.id, !game.isFavorite)}
        >
          {game.isFavorite ? "★ Unfavorite" : "☆ Favorite"}
        </Button>

        {/* Details button */}
        <Button as={Link} to={`/games/${game.id}`} variant="primary" size="sm">
          Details
        </Button>
      </Card.Body>
    </Card>
  );
}

export default GameCard;