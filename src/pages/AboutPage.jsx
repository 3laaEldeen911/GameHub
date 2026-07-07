import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./AboutPage.css";

/* ─── Reusable Game Card ─────────────────────────────────── */
function GameCard({ game }) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <div className="about-game-card">
      <div className="about-game-card-img-wrap">
        {!imgErr ? (
          <img
            src={game.thumbnail || game.background_image}
            alt={game.title || game.name}
            loading="lazy"
            onError={() => setImgErr(true)}
          />
        ) : (
          <div className="about-game-card-fallback">
            <span>🎮</span>
          </div>
        )}
      </div>
      <p className="about-game-card-title">{game.title || game.name}</p>
    </div>
  );
}

/* ─── API fetcher for "Massive Game Library" ─────────────── */
function useGamesLibrary() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    // RAWG public API – no key needed for basic usage
    fetch(
      "https://api.rawg.io/api/games?page_size=10&ordering=-added&key=&dates=2020-01-01,2024-12-31"
    )
      .then((r) => {
        if (!r.ok) throw new Error("Network response was not ok");
        return r.json();
      })
      .then((data) => {
        if (!cancelled) {
          setGames(data.results?.slice(0, 10) || []);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          // Fallback: free-games-ggapi
          fetch("https://www.freetogame.com/api/games?sort-by=popularity")
            .then((r) => r.json())
            .then((data) => {
              if (!cancelled) {
                setGames(data.slice(0, 10));
                setLoading(false);
              }
            })
            .catch((err) => {
              if (!cancelled) {
                setError(err.message);
                setLoading(false);
              }
            });
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { games, loading, error };
}

/* ─── API fetcher for "Exclusive Deals" ─────────────────── */
function useExclusiveDeals() {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetch("https://www.freetogame.com/api/games?sort-by=release-date")
      .then((r) => {
        if (!r.ok) throw new Error("Network response was not ok");
        return r.json();
      })
      .then((data) => {
        if (!cancelled) {
          setDeals(data.slice(0, 10));
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { deals, loading, error };
}

/* ─── Loading skeleton ───────────────────────────────────── */
function GameCardSkeleton() {
  return (
    <div className="about-game-card skeleton">
      <div className="about-game-card-img-wrap skeleton-img" />
      <div className="skeleton-line" />
    </div>
  );
}

/* ─── Massive Game Library section ──────────────────────── */
function MassiveLibraryCard() {
  const { games, loading, error } = useGamesLibrary();

  return (
    <div className="about-feature-card">
      <div className="about-feature-left">
        <h3 className="about-feature-title">Massive Game Library</h3>
        <p className="about-feature-desc">
          Dive into a vast collection of thousands of titles across every genre
          and platform. From action-packed shooters to relaxing puzzle games, our
          library grows every week to bring you the latest hits and timeless
          classics. Whether you&apos;re a casual gamer or a hardcore enthusiast,
          you&apos;ll always find something exciting to play.
        </p>
        <Link to="/browse" className="about-feature-btn">
          Browse Games
        </Link>
      </div>
      <div className="about-feature-right">
        {error && (
          <p className="about-api-error">Could not load games. Try again later.</p>
        )}
        <div className="about-games-grid">
          {loading
            ? Array.from({ length: 10 }).map((_, i) => (
                <GameCardSkeleton key={i} />
              ))
            : games.map((g) => (
                <GameCard key={g.id} game={g} />
              ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Exclusive Deals section ────────────────────────────── */
function ExclusiveDealsCard() {
  const { deals, loading, error } = useExclusiveDeals();

  return (
    <div className="about-feature-card about-feature-card--reversed">
      <div className="about-feature-left">
        <div className="about-exclusive-img-wrap">
          {error && (
            <p className="about-api-error about-api-error--center">
              Could not load games.
            </p>
          )}
          <div className="about-games-grid">
            {loading
              ? Array.from({ length: 10 }).map((_, i) => (
                  <GameCardSkeleton key={i} />
                ))
              : deals.map((g) => (
                  <GameCard key={g.id} game={g} />
                ))}
          </div>
        </div>
      </div>
      <div className="about-feature-right about-feature-right--text">
        <h3 className="about-feature-title">Exclusive Deals</h3>
        <p className="about-feature-desc">
          Unlock offers you won&apos;t find anywhere else. We partner directly
          with publishers to bring you incredible discounts, limited-time
          bundles, and exclusive pre-order bonuses. With deals dropping
          regularly, you&apos;ll always have a reason to check back and grab
          your next favourite game at the best price.
        </p>
        <Link to="/browse" className="about-feature-btn">
          Browse Deals
        </Link>
      </div>
    </div>
  );
}

/* ─── Main About Page ────────────────────────────────────── */
export default function AboutPage() {
  return (
    <div className="about-page">
      <Navbar />

      {/* ── Hero ── */}
      <section className="about-hero">
        <div className="about-hero-overlay" />
        <div className="about-hero-content">
          <h1 className="about-hero-title">About Us</h1>
          <p className="about-hero-subtitle">
            GameVerse is dedicated to bring you the best games from around the
            world. Our mission is to provide an unparalleled gaming platform
            where your passion for play can thrive.
          </p>
          <Link to="/browse" className="about-hero-btn">
            Browse Games
          </Link>
        </div>
      </section>

      {/* ── What We Offer ── */}
      <section className="about-offers">
        <div className="about-offers-inner">
          <h2 className="about-offers-heading">What We Offer</h2>
          <MassiveLibraryCard />
          <ExclusiveDealsCard />
        </div>
      </section>

      <Footer />
    </div>
  );
}
