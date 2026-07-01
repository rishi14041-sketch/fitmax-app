import React from "react";

export default function Home({ user, onNavigate }) {
  return (
    <>
      <div className="hero-grid hero-large">
        <div className="hero-copy-wrapper hero-copy-premium reveal-on-scroll">
          <span className="eyebrow">Welcome to FITMAX</span>
          <h1 className="hero-title hero-title-large">Maximize your strength, fuel, and focus.</h1>
          <p className="hero-copy hero-copy-large">
            Fitmax blends elite fitness tracking with premium nutrition guidance so you can perform better every day.
          </p>
          {/* Profile Card (original style, now clickable) */}
          {user && (
            <div
              className="profile-card"
              style={{
                marginBottom: 24,
                marginTop: 8,
                display: "flex",
                alignItems: "center",
                gap: 18,
                background: "rgba(30,41,59,0.92)",
                borderRadius: 18,
                padding: "18px 24px",
                boxShadow: "0 2px 16px 0 rgba(80,200,255,0.08)",
                cursor: "pointer",
                transition: "box-shadow 0.22s, transform 0.18s",
              }}
              onClick={() => onNavigate && onNavigate("profile")}
              title="Go to Profile"
            >
              <img
                src={user.profilePic || user.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || "U")}`}
                alt="Profile"
                style={{ width: 72, height: 72, borderRadius: "50%", objectFit: "cover", border: "2px solid #38bdf8" }}
              />
              <div style={{ fontWeight: 600, fontSize: "1.18rem", color: "#38bdf8" }}>{user.name}</div>
            </div>
          )}
          <div className="hero-stats reveal-on-scroll">
            <div className="stat-pill">
              <strong>32%</strong>
              <span>More energy by week 2</span>
            </div>
            <div className="stat-pill">
              <strong>4.8/5</strong>
              <span>User satisfaction score</span>
            </div>
            <div className="stat-pill">
              <strong>90+</strong>
              <span>Daily habits tracked</span>
            </div>
          </div>
          <div className="hero-actions">
            <div>
              <button className="btn-primary btn-large" onClick={() => onNavigate && onNavigate("plans")}>Start your plan</button>
              <p className="hero-button-note">Build a personalized routine with nutrition and recovery guidance.</p>
            </div>
            <div>
              <button className="btn-secondary" onClick={() => onNavigate && onNavigate("workouts")}>Explore workouts</button>
              <p className="hero-button-note">Browse training plans for strength, fat loss, and mobility.</p>
            </div>
          </div>
        </div>
        <div className="hero-images reveal-on-scroll">
          <div className="hero-image-card hero-image-large reveal-on-scroll">
            <img
              src="/workout-session.png"
              alt="Workout session"
              style={{ objectFit: "cover", width: "100%", height: "320px", borderRadius: "18px" }}
            />
            <div className="image-caption">Strength, sweat, and momentum.</div>
          </div>
          <div className="hero-image-row">
            <div className="hero-image-card reveal-on-scroll">
              <img
                src="https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=900&q=80"
                alt="Healthy meal"
              />
              <div className="image-caption">Smart meals for growth.</div>
            </div>
            <div className="hero-image-card reveal-on-scroll">
              <img
                src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=900&q=80"
                alt="Recovery and stretch"
              />
              <div className="image-caption">Recovery and focus.</div>
            </div>
            <div className="hero-image-card reveal-on-scroll">
              <img
                src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80"
                alt="Fitness tracking"
              />
              <div className="image-caption">Track your plan and progress visually.</div>
            </div>
          </div>
        </div>
      </div>
      <div className="home-highlight-grid">
        <div className="highlight-card highlight-gradient reveal-on-scroll">
          <strong>Build habits that last</strong>
          <p>Plan your training, recovery, and meals in one polished dashboard.</p>
        </div>
        <div className="highlight-card reveal-on-scroll">
          <strong>Track progress visually</strong>
          <p>See your weekly momentum, calories, and recovery trends at a glance.</p>
        </div>
        <div className="highlight-card reveal-on-scroll">
          <strong>Fuel smarter</strong>
          <p>Use meal templates that support lean muscle, energy, and fat loss goals.</p>
        </div>
      </div>
      <section className="featured-section reveal-on-scroll">
        <div className="featured-card">
          <strong>Live progress panels</strong>
          <p>Real-time visuals for weight, calories, and training intensity.</p>
        </div>
        <div className="featured-card">
          <strong>Recovery-first design</strong>
          <p>Nutrition, sleep, and mobility support built into every plan.</p>
        </div>
      </section>
      <div className="callout-card home-callout reveal-on-scroll">
        <div>
          <h2>Everything your wellness journey needs.</h2>
          <p>
            Track body composition, set daily intake targets, and build the right workout plan for your goals.
          </p>
        </div>
        <div className="callout-metrics">
          <div>
            <strong>Fat loss</strong>
            <span>7-day plan included</span>
          </div>
          <div>
            <strong>Muscle build</strong>
            <span>Protein-focused guidance</span>
          </div>
        </div>
      </div>
    </>
  );
}
