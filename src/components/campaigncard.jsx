
function CampaignCard({ title, category, description, raised, goal, image }) {

  const progress = (raised / goal) * 100;

  return (
    <div className="campaign-card">

      <div className="campaign-image">
        <img src={image} alt={title} />
        <span className="campaign-category">{category}</span>
      </div>

      <div className="campaign-content">

        <h3>{title}</h3>

        <p>{description}</p>

        <div className="campaign-funding">
          <strong>KSh {raised.toLocaleString()}</strong>
          <span>of KSh {goal.toLocaleString()}</span>
        </div>

        <div className="progress meki-progress">
          <div
            className="progress-bar"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <div className="campaign-progress-label">
          {Math.round(progress)}% funded
        </div>

      </div>

    </div>
  );
}

export default CampaignCard;