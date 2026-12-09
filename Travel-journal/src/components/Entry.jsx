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
      </div>
    </article>
  );
}
