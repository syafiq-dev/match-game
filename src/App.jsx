import { useState, useEffect } from "react";
import Card from "./components/Card";
import GameHeader from "./components/GameHeader";

const cardValues = [
  "🍉",
  "🍍",
  "🍒",
  "🫐",
  "🥝",
  "🍌",
  "🍇",
  "🍊",
  "🍉",
  "🍍",
  "🍒",
  "🫐",
  "🥝",
  "🍌",
  "🍇",
  "🍊",
];

const App = () => {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedcards, setMatchedCards] = useState([]);

  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);

  const [isLocked, setIsLocked] = useState(false);

  const shuffleArray = (arr) => {
    const shuffled = [...arr];

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [
        shuffled[j],
        shuffled[i],
      ];
    }

    return shuffled;
  };

  const initilizeGame = () => {
    // shuffle cards
    const shuffled = shuffleArray(cardValues);

    setCards(
      shuffled.map((value, index) => ({
        id: index,
        value,
        isFlipped: false,
        isMatched: false,
      }))
    );

    setMoves(0);
    setScore(0);

    setMatchedCards([]);
    setFlippedCards([]);
  };

  useEffect(() => {
    initilizeGame();
  }, []);

  const handleCardClick = (card) => {
    // dont allow click if flipped or match
    if (
      card.isFlipped ||
      card.isMatched ||
      isLocked ||
      flippedCards.length === 2
    ) {
      return;
    }

    //Update card flipped state
    const newCards = cards.map((c) => {
      if (c.id === card.id) {
        return { ...c, isFlipped: true };
      } else {
        return c;
      }
    });

    setCards(newCards);

    const newFlippedCards = [...flippedCards, card.id];
    setFlippedCards(newFlippedCards);

    // check for match if 2 cards are flipped
    if (flippedCards.length === 1) {
      setIsLocked(true);
      const firstCard = cards[flippedCards[0]];

      if (firstCard.value === card.value) {
        setTimeout(() => {
          setMatchedCards((prev) => [
            ...prev,
            firstCard.id,
            card.id,
          ]);

          // increase score
          setScore((prev) => prev + 1);

          setCards((prev) =>
            prev.map((c) => {
              if (
                c.id === card.id ||
                c.id === firstCard.id
              ) {
                return { ...c, isMatched: true };
              } else {
                return c;
              }
            })
          );
          setFlippedCards([]);

          setIsLocked(false);
        }, 500);
      } else {
        // flip back c1, c2

        setTimeout(() => {
          const flippedBackCard = newCards.map((c) => {
            if (
              newFlippedCards.includes(c.id) ||
              c.id === card.id
            ) {
              return { ...c, isFlipped: false };
            } else {
              return c;
            }
          });

          setCards(flippedBackCard);
          setFlippedCards([]);

          setIsLocked(false);
        }, 1000);
      }

      setMoves((prev) => prev + 1);
    }
  };

  return (
    <div className="app">
      <GameHeader
        score={score}
        moves={moves}
        onReset={initilizeGame}
      />

      {/* Cards Grid */}
      <div className="cards-grid">
        {cards.map((card) => (
          <Card card={card} onClick={handleCardClick} />
        ))}
      </div>
    </div>
  );
};

export default App;
