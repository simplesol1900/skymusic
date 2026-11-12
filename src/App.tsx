import { useEffect, useState } from "react";

const heroImage =
  "https://images.unsplash.com/photo-1578183560339-2843a1d8a86c?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1800";
const albumImage =
  "https://images.unsplash.com/photo-1573460532456-55c00b654160?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900";

const tracks = [
  { title: "Fever Dream", duration: "3:48" },
  { title: "Velvet Static", duration: "4:12" },
  { title: "After Midnight", duration: "3:26" },
  { title: "Slow Motion", duration: "4:03" },
];

const shows = [
  { date: "18", month: "Oct", city: "London, UK", venue: "The Roundhouse" },
  { date: "24", month: "Oct", city: "Paris, FR", venue: "Le Trianon" },
  { date: "02", month: "Nov", city: "Berlin, DE", venue: "Columbia Theater" },
];

function PlayIcon({ pause = false }: { pause?: boolean }) {
  return pause ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m8 5 11 7-11 7V5Z" fill="currentColor" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M14 7l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export default function App() {
  const [activeTrack, setActiveTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(18);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setProgress((current) => (current >= 100 ? 0 : current + 0.25));
    }, 200);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const selectTrack = (index: number) => {
    if (index !== activeTrack) {
      setActiveTrack(index);
      setProgress(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((value) => !value);
  };

  return (
    <main>
      <section className="hero" id="home">
        <img
          className="hero__image"
          src={heroImage}
          alt="Musician performing under red stage lights"
        />
        <div className="hero__overlay" />
        <header className="nav shell">
          <a className="brand" href="#home" aria-label="Noah Vale home">
            NV<span>.</span>
          </a>
          <button
            className="menu-button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
          <nav className={menuOpen ? "nav__links nav__links--open" : "nav__links"}>
            <a href="#music" onClick={() => setMenuOpen(false)}>
              Music
            </a>
            <a href="#tour" onClick={() => setMenuOpen(false)}>
              Tour
            </a>
            <a href="#story" onClick={() => setMenuOpen(false)}>
              Story
            </a>
            <a className="nav__listen" href="#music" onClick={() => setMenuOpen(false)}>
              Listen now
            </a>
          </nav>
        </header>

        <div className="hero__content shell">
          <div className="hero__eyebrow">
            <span />
            New album out now
          </div>
          <h1>
            NOAH
            <br />
            <em>VALE</em>
          </h1>
          <div className="hero__bottom">
            <button
              className="round-play"
              aria-label={isPlaying ? "Pause Fever Dream" : "Play Fever Dream"}
              onClick={() => setIsPlaying((value) => !value)}
            >
              <PlayIcon pause={isPlaying} />
            </button>
            <p>
              A new collection of midnight songs,
              <br />
              made for the in-between hours.
            </p>
          </div>
        </div>
        <a className="scroll-cue" href="#music" aria-label="Scroll to music">
          <span>Explore</span>
          <i />
        </a>
      </section>

      <section className="release section shell" id="music">
        <div className="section-label">
          <span>01</span>
          Latest release
        </div>
        <div className="release__grid">
          <div className="album-art">
            <img src={albumImage} alt="Silhouette of Noah Vale performing on stage" />
            <span className="album-art__title">FEVER DREAM</span>
            <span className="album-art__artist">NOAH VALE</span>
          </div>
          <div className="release__content">
            <p className="kicker">The new album</p>
            <h2>
              Fever <em>Dream</em>
            </h2>
            <p className="release__intro">
              Ten songs suspended between sleep and waking. A record about distance, desire, and
              finding beauty in the blur.
            </p>

            <div className="track-list">
              {tracks.map((track, index) => (
                <button
                  className={activeTrack === index ? "track track--active" : "track"}
                  onClick={() => selectTrack(index)}
                  key={track.title}
                >
                  <span className="track__number">
                    {activeTrack === index && isPlaying ? (
                      <span className="equalizer" aria-label="Now playing">
                        <i />
                        <i />
                        <i />
                      </span>
                    ) : (
                      String(index + 1).padStart(2, "0")
                    )}
                  </span>
                  <span className="track__title">{track.title}</span>
                  <span className="track__duration">{track.duration}</span>
                  <span className="track__play">
                    <PlayIcon pause={activeTrack === index && isPlaying} />
                  </span>
                </button>
              ))}
            </div>

            <div className="player">
              <button
                aria-label={isPlaying ? "Pause" : "Play"}
                onClick={() => setIsPlaying((value) => !value)}
              >
                <PlayIcon pause={isPlaying} />
              </button>
              <div className="player__meta">
                <strong>{tracks[activeTrack].title}</strong>
                <span>Noah Vale</span>
              </div>
              <div
                className="player__progress"
                onClick={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect();
                  setProgress(((event.clientX - rect.left) / rect.width) * 100);
                }}
                role="slider"
                aria-label="Song progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress)}
                tabIndex={0}
              >
                <i style={{ width: `${progress}%` }} />
              </div>
              <span className="player__time">{tracks[activeTrack].duration}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="story section" id="story">
        <div className="shell story__inner">
          <div className="section-label section-label--light">
            <span>02</span>
            The story
          </div>
          <blockquote>“Music is the only place I know where time can stop completely.”</blockquote>
          <div className="story__copy">
            <p>
              Born by the sea and raised on old records, Noah Vale makes music for quiet rooms and
              loud hearts.
            </p>
            <a href="#tour">
              See Noah live <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section className="tour section shell" id="tour">
        <div className="section-label">
          <span>03</span>
          Live dates
        </div>
        <div className="tour__heading">
          <h2>
            On the <em>road</em>
          </h2>
          <p>Fever Dream Tour · Autumn 2025</p>
        </div>
        <div className="shows">
          {shows.map((show) => (
            <article className="show" key={show.city}>
              <div className="show__date">
                <strong>{show.date}</strong>
                <span>{show.month}</span>
              </div>
              <div className="show__location">
                <h3>{show.city}</h3>
                <p>{show.venue}</p>
              </div>
              <button onClick={() => window.alert(`Tickets for ${show.city} coming soon.`)}>
                Tickets <ArrowIcon />
              </button>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <div className="shell footer__inner">
          <div>
            <a className="brand" href="#home">
              NV<span>.</span>
            </a>
            <p>Stay close. New music is coming.</p>
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              window.alert("You're on the list.");
              event.currentTarget.reset();
            }}
          >
            <label htmlFor="email">Join the mailing list</label>
            <div>
              <input id="email" type="email" placeholder="YOUR EMAIL ADDRESS" required />
              <button aria-label="Subscribe" type="submit">
                <ArrowIcon />
              </button>
            </div>
          </form>
          <div className="socials">
            <a href="#instagram">Instagram</a>
            <a href="#spotify">Spotify</a>
            <a href="#youtube">YouTube</a>
          </div>
        </div>
        <div className="shell footer__legal">
          <span>© 2025 Noah Vale</span>
          <span>Independent artist</span>
        </div>
      </footer>
    </main>
  );
}
