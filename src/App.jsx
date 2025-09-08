import CardGrid from "./components/CardGrid";
import Scoreboard from "./components/Scoreboard";
import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [cards, setCards] = useState([]);
  const [clicked, setClicked] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  // Fetch Pokemon data
  useEffect(() => {
    async function fetchData() {
      const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=12");
      const data = await res.json();
      const formatted = data.results.map((p, i) => ({
        id: i,
        name: p.name,
        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${
          i + 1
        }.png`,
      }));
      setCards(shuffle(formatted));
    }
    fetchData();
  }, []);

  // Shuffle helper
  function shuffle(arr) {
    return [...arr].sort(() => Math.random() - 0.5);
  }

  function handleCardClick(id) {
    if (clicked.includes(id)) {
      // Reset score
      setScore(0);
      setClicked([]);
    } else {
      const newScore = score + 1;
      setScore(newScore);
      if (newScore > bestScore) setBestScore(newScore);
      setClicked([...clicked, id]);
    }
    setCards(shuffle(cards));
  }

  return (
    <div className="app">
      <h1 className="title">Pokémon Memory Game</h1>
      <Scoreboard score={score} bestScore={bestScore} />
      <CardGrid cards={cards} onCardClick={handleCardClick} />
    </div>
  );
}

export default App;
