const WrestleCard = ({
  id,
  name,
  wrestlingName,
  moniker,
  image,
  socialMedia,
  champion,
  legend,
  deleteWrestler,
  editWrestler,
  toggleChampion
}) => {
  return (
    <div className="wrestle-card">
      <img
        src={image}
        alt={wrestlingName}
        className="wrestle-image"
      />

      <h2>{wrestlingName}</h2>

      <h3>{moniker}</h3>

      <p>{name}</p>

      <a
        href={socialMedia}
        target="_blank"
        rel="noopener noreferrer"
      >
        Follow on Instagram
      </a>

      <p>
        {champion
          ? "🏆 Champion"
          : "❌ Not a champion"}
      </p>

      <p>
        {legend
          ? "⭐ Hall of Famer"
          : "🔥 Future Legend"}
      </p>

      <div className="card-buttons">
        <button
          onClick={() =>
            editWrestler(
              id,
              wrestlingName, 
              moniker,
              legend,
              champion,
              image
            )
          }
        >
          Edit
        </button>

        <button
          onClick={() => toggleChampion(id)}
        >
          Toggle Champion
        </button>



        <button
          onClick={() => deleteWrestler(id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default WrestleCard;