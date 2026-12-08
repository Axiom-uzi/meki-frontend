
function CampaignCard({ title, category, description, raised = 0, goal = 0, image }) {
  const progress = goal > 0
    ? Math.min((raised / goal) * 100, 100)
    : 0;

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

        <div
          className="progress meki-progress"
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <div
            className="progress-bar"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="campaign-progress-label">
          {Math.round(progress)}% funded
        </div>

      </div>

    </div>
  );
}

export default CampaignCard;