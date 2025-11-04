import { useState } from "react";
import { episodeList } from "./data";
import "./index.css";

export default function App() {
  const [episodes] = useState(episodeList);

  const [selectedEpisode, setSelectedEpisode] = useState(null);

  return (
    <main className="app">
      <h1>Dark Echoes</h1>

      <section className="content">
        <EpisodeList
          episodes={episodes}
          onSelect={setSelectedEpisode}
          selectedEpisode={selectedEpisode}
        />
        <EpisodeDetails episode={selectedEpisode} />
      </section>
    </main>
  );
}

function EpisodeList({ episodes, onSelect, selectedEpisode }) {
  return (
    <ul className="episode-list">
      {episodes.map((ep) => (
        <li
          key={ep.id}
          className={selectedEpisode?.id === ep.id ? "selected" : ""}
          onClick={() => onSelect(ep)}
        >
          <h3>{ep.title}</h3>
          <button
            className="watch-btn"
            onClick={(e) => {
              e.stopPropagation();
              alert(`Now playing: ${ep.title}`);
            }}
          >
            Watch Now
          </button>
        </li>
      ))}
    </ul>
  );
}

function EpisodeDetails({ episode }) {
  if (!episode) {
    return (
      <section className="details empty">
        <h2>Episode Details</h2>
        <p>Select an episode to learn more about it.</p>
      </section>
    );
  }

  return (
    <section className="details">
      <h2>{episode.title}</h2>
      <p>{episode.description}</p>
    </section>
  );
}
