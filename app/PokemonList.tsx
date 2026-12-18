"use client";

import { useMemo, useState } from "react";

export type Pokemon = {
  id: string;
  name: string;
  image: string;
};

export default function PokemonList({ pokemons }: { pokemons: Pokemon[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^#/, "");
    if (!q) return pokemons;

    return pokemons.filter(
      (p) => p.name.toLowerCase().includes(q) || p.id === q
    );
  }, [query, pokemons]);

  return (
    <>
      <div className="search">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher par nom ou numéro (ex : pika, 25, #25)"
          aria-label="Rechercher un Pokémon"
        />
        <span className="search-count">
          {filtered.length} / {pokemons.length}
        </span>
      </div>

      {filtered.length === 0 ? (
        <p className="empty">Aucun Pokémon trouvé pour « {query} »</p>
      ) : (
        <div className="grid">
          {filtered.map((pokemon) => (
            <div key={pokemon.id} className="card">
              <span className="number">#{pokemon.id}</span>
              <img
                src={pokemon.image}
                alt={pokemon.name}
                width={120}
                height={120}
                loading="lazy"
              />
              <h2>{pokemon.name}</h2>
            </div>
          ))}
        </div>
      )}
    </>
  );
}