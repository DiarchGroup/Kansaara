export default function BrandQuote() {
  return (
    <section className="section section--founder">
      <div className="container">
        <div className="founder-grid reveal">
          <div
            className="placeholder founder-img"
            style={{
              backgroundImage: 'url("/images/artisan_working.png")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <div>
            <span className="founder-quote-mark">&ldquo;</span>
            <blockquote className="founder-quote">
              The sound of the hammer hitting the metal is the heartbeat of our heritage.
              With Kansaara, we return health, pride, and a UNESCO craft legacy
              to the heart of the home.
            </blockquote>
            <div className="founder-attribution">The Kansaara Philosophy</div>
          </div>
        </div>
      </div>
    </section>
  );
}
