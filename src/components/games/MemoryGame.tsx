import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Trophy } from 'lucide-react';

interface MemoryGameProps {
  onBack: () => void;
}

type CardType = {
  id: number;
  value: string;
  isFlipped: boolean;
  isMatched: boolean;
};

const cardNames = {
  '🎮': 'Game controller',
  '🎯': 'Target',
  '🎨': 'Palette',
  '🎭': 'Theatre masks',
  '🎪': 'Circus tent',
  '🎸': 'Guitar',
  '🎺': 'Trumpet',
  '🎻': 'Violin',
};
const emojis = Object.keys(cardNames);

const MemoryGame = ({ onBack }: MemoryGameProps) => {
  const [cards, setCards] = useState<CardType[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const isWon = matches === emojis.length;
  const flipTimer = useRef<number>();
  const [announcement, setAnnouncement] = useState('');

  const initializeGame = () => {
    window.clearTimeout(flipTimer.current);
    setAnnouncement('');
    const gameCards = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        value: emoji,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(gameCards);
    setFlippedCards([]);
    setMoves(0);
    setMatches(0);
  };

  useEffect(() => {
    initializeGame();
    return () => window.clearTimeout(flipTimer.current);
  }, []);

  const handleCardClick = (cardId: number) => {
    if (flippedCards.length === 2 || flippedCards.includes(cardId) || cards[cardId].isMatched) {
      return;
    }

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);

    setCards((prev) =>
      prev.map((card) => (card.id === cardId ? { ...card, isFlipped: true } : card))
    );

    if (newFlippedCards.length === 2) {
      setMoves((prev) => prev + 1);
      const [firstId, secondId] = newFlippedCards;

      if (cards[firstId].value === cards[secondId].value) {
        // Match found
        flipTimer.current = window.setTimeout(() => {
          setCards((prev) =>
            prev.map((card) =>
              card.id === firstId || card.id === secondId ? { ...card, isMatched: true } : card
            )
          );
          setMatches((prev) => prev + 1);
          setAnnouncement(
            matches + 1 === emojis.length
              ? `All pairs matched in ${moves + 1} moves.`
              : `Match found: ${cardNames[cards[firstId].value]}. ${matches + 1} of ${emojis.length} pairs matched.`
          );
          setFlippedCards([]);
        }, 500);
      } else {
        setAnnouncement('');
        // No match
        flipTimer.current = window.setTimeout(() => {
          setCards((prev) =>
            prev.map((card) =>
              card.id === firstId || card.id === secondId ? { ...card, isFlipped: false } : card
            )
          );
          setAnnouncement('No match. Both cards are face down.');
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="pb-16 pt-8 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button onClick={onBack} variant="outline" size="lg">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Demos
            </Button>
            <div className="flex gap-6 items-center">
              <div className="text-center">
                <div className="text-sm text-muted-foreground">Moves</div>
                <div className="text-2xl font-bold">{moves}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-muted-foreground">Matches</div>
                <div className="text-2xl font-bold text-primary">
                  {matches}/{emojis.length}
                </div>
              </div>
            </div>
          </div>

          <p role="status" className="sr-only">
            {announcement}
          </p>
          <Card className="glass-vibrant border-0">
            <CardContent className="p-6">
              {isWon && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-12 space-y-6"
                >
                  <Trophy className="w-20 h-20 mx-auto text-primary" />
                  <div>
                    <h2 className="text-3xl font-bold mb-2">Congratulations! 🎉</h2>
                    <p className="text-lg text-muted-foreground">
                      You completed the game in {moves} moves!
                    </p>
                  </div>
                </motion.div>
              )}
              <>
                <div className="grid grid-cols-4 gap-2 sm:gap-4 mb-6">
                  {cards.map((card) => (
                    <motion.div
                      key={card.id}
                      whileHover={!card.isFlipped && !card.isMatched ? { scale: 1.05 } : {}}
                      whileTap={!card.isFlipped && !card.isMatched ? { scale: 0.95 } : {}}
                    >
                      <button
                        onClick={() => handleCardClick(card.id)}
                        aria-disabled={
                          card.isFlipped || card.isMatched || flippedCards.length === 2
                        }
                        aria-label={`Card ${card.id + 1}: ${
                          card.isMatched
                            ? `matched, ${cardNames[card.value]}`
                            : card.isFlipped
                              ? `face up, ${cardNames[card.value]}`
                              : 'face down'
                        }`}
                        className={`
                            w-full aspect-square rounded-lg text-xl font-bold sm:text-5xl
                            transition-all duration-300 transform
                            ${
                              card.isFlipped || card.isMatched
                                ? 'bg-primary/10 border-2 border-primary'
                                : 'bg-muted hover:bg-muted/80 border-2 border-input'
                            }

                          `}
                      >
                        <span aria-hidden="true">
                          {card.isFlipped || card.isMatched ? card.value : '❓'}
                        </span>
                      </button>
                    </motion.div>
                  ))}
                </div>

                <div className="flex justify-center">
                  <Button onClick={initializeGame} variant="outline" size="lg">
                    {isWon ? 'Play Again' : 'Reset Game'}
                  </Button>
                </div>
              </>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default MemoryGame;
