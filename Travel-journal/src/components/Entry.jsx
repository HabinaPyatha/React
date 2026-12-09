export default function Entry() {
  return (
    <article className="journal-entry">
      <div className="main-image-container">
        <img
          className="main-image"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2cKsQZZuKO6XjF59DZ2KYn9wjrin-9nnYKsI956dvVg&s=10"
          alt="Pokhara"
        />
      </div>
      <div>
        <i className="fa-solid fa-location-dot"></i>
        <span>Pokhara</span>
        <a href="https://maps.app.goo.gl/Sp7mS7fGJy3ep5rN6" alt="Pokhara">
          View on Google Maps
        </a>
        <h2 className="entry-title">Pokhara</h2>
        <p className="entry-text">
          Pokhara is the capital of Gandaki Province and Nepal's second-largest
          city, widely known as the country's "Tourism Capital" and the main
          gateway to the Annapurna trekking region.
        </p>
      </div>
    </article>
  );
}
