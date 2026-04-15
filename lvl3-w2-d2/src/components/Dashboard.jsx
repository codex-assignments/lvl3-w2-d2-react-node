import { useState } from "react";
import Hero from "./Hero";
export default function Dashboard() {
  const [score, setScore] = useState(0);
  function updateScore(points) {
    setScore(score + points);
  }

  return (
    <>
      <main>
        <Hero />
        <section>
          <h2>Number State:</h2>
          <p>Score: {score}</p>
          <button onClick={() => updateScore(1)}>Add 1</button>
          <button onClick={() => updateScore(2)}>Add 2</button>
          <button onClick={() => updateScore(3)}>Add 3</button>
        </section>
      </main>
    </>
  );
}
