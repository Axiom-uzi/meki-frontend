

import CampaignCard from '../components/campaigncard.jsx';

function Home() {
  return (
    <>
    <section className="meki-hero">
      <div className="container">
        <div className="row align-items-center">

          {/* Hero Text */}
          <div className="col-lg-6 hero-content">

            <span className="hero-tag">
              COMMUNITY. CONNECTION. IMPACT.
            </span>

            <h1>
              Big things happen
              <br />
              when we <span>give</span>
              <br />
              together.
            </h1>

            <p className="hero-description">
              Every contribution brings someone closer to making
              something possible. Rally your community, support a cause
              and turn collective generosity into real progress.
            </p>

            <div className="hero-buttons">
              <button className="hero-primary-button">
                Start a Campaign
              </button>

              <button className="hero-secondary-button">
                Explore Campaigns
              </button>
            </div>

            <div className="hero-note">
              <span className="hero-note-dot"></span>
              Small contributions. Collective impact.
            </div>

          </div>

          {/* Hero Visual */}
          <div className="col-lg-6 hero-visual">

            <div className="hero-visual-card">

              <div className="hero-card-top">
                <span>COMMUNITY CAMPAIGN</span>
                <span className="hero-card-badge">LIVE</span>
              </div>

              <div className="hero-visual-placeholder">
                <div className="hero-visual-circle">
                  M
                </div>
              </div>

              <div className="hero-card-details">

                <h3>Building Brighter Futures</h3>

                <p>
                  Help us bring educational opportunities
                  to young learners.
                </p>

                <div className="funding-label">
                  <span>Raised</span>
                  <span>75% funded</span>
                </div>

                <div className="progress meki-progress">
                  <div
                    className="progress-bar"
                    role="progressbar"
                    style={{ width: '75%' }}
                    aria-valuenow="75"
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>

                <div className="funding-amounts">
                  <strong>KSh 75,000</strong>
                  <span>of KSh 100,000</span>
                </div>

              </div>

            </div>

            <div className="hero-floating-note">
              <div className="floating-icon">+</div>
              <div>
                <strong>People coming together</strong>
                <p>One goal. Many hands.</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
    <HowItWorks />
    <FeaturedCampaigns />
    <AboutMeki />
    </>
  );
}

function HowItWorks() {
  return (
    <section className="how-it-works-section" id="how-it-works">
      <div className="container">

        {/* Section Heading */}
        <div className="section-heading text-center">

          <span className="section-tag">
            HOW MEKI WORKS
          </span>

          <h2>
            Turning generosity
            <br />
            into <span>something real.</span>
          </h2>

          <p>
            Making a difference doesn't have to be complicated.
            Here's how you can get started.
          </p>

        </div>

        {/* Steps */}
        <div className="row g-4 mt-4">

          {/* Step One */}
          <div className="col-md-4">
            <div className="how-card">

              <div className="how-card-top">
                <span className="how-number">01</span>
                <div className="how-icon purple-icon">+</div>
              </div>

              <h3>Start Something</h3>

              <p>
                Create a campaign, share your story and set
                a goal that brings your vision to life.
              </p>

              <span className="how-card-label">
                CREATE A CAMPAIGN
              </span>

            </div>
          </div>

          {/* Step Two */}
          <div className="col-md-4">
            <div className="how-card orange-card">

              <div className="how-card-top">
                <span className="how-number">02</span>
                <div className="how-icon orange-icon">↗</div>
              </div>

              <h3>Bring People Together</h3>

              <p>
                Share your campaign with friends, family
                and communities ready to support you.
              </p>

              <span className="how-card-label">
                SHARE YOUR CAUSE
              </span>

            </div>
          </div>

          {/* Step Three */}
          <div className="col-md-4">
            <div className="how-card">

              <div className="how-card-top">
                <span className="how-number">03</span>
                <div className="how-icon purple-icon">✓</div>
              </div>

              <h3>Make It Happen</h3>

              <p>
                Watch contributions add up and take
                meaningful steps towards your goal.
              </p>

              <span className="how-card-label">
                MAKE AN IMPACT
              </span>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}


function FeaturedCampaigns() {
  const Campaigns = [
    {
      title: 'Education for Every Child',
      category: 'EDUCATION',
      description: 'Help children access better learning opportunities.',
      raised: 75000,
      goal: 100000,
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b'
    },
    {
      title: 'Community Healthcare',
      category: 'HEALTH',
      description: 'Support access to essential healthcare services.',
      raised: 45000,
      goal: 80000,
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d'
    },
    {
      title: 'A Better Community',
      category: 'COMMUNITY',
      description: 'Bring people together to improve our neighbourhood.',
      raised: 60000,
      goal: 90000,
      image: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8'
    }
  ];

  return (
    <section className="featured-campaigns-section">
      <div className="container">

        <div className="section-heading">
          <span className="section-tag">MAKING A DIFFERENCE</span>

          <h2>
            Causes worth <span>coming together for.</span>
          </h2>

          <p>
            Discover campaigns making an impact through
            the power of collective generosity.
          </p>
        </div>

        <div className="row g-4 mt-4">
          {campaigns.map((campaign, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <CampaignCard {...campaign} />
            </div>
          ))}
        </div>
        <div className="campaigns-action">
            <a href="/campaigns" className="view-campaigns-button">
            View All Campaigns
            <span>→</span>
            </a>
            </div>

      </div>
    </section>
  );
}

function AboutMeki() {
  return (
    <section className="about-meki-section" id="about">
      <div className="container">

        <div className="about-top">
          <span className="about-label">A LITTLE ABOUT US</span>
          <span className="about-number">01 — MEKI</span>
        </div>

        <div className="row align-items-center g-5">

          {/* Left side */}
          <div className="col-lg-7">

            <h2 className="about-heading">
              Community has always been our
              <span> greatest resource.</span>
            </h2>

            <p className="about-description">
              MEKI brings people, groups and organisations together
              through a shared platform for fundraising and collective
              giving.
            </p>

            <p className="about-description">
              From community initiatives to personal causes, we're
              making it easier to turn generosity into action.
            </p>

            <a href="/about" className="about-button">
              Discover MEKI <span>↗</span>
            </a>

          </div>

          {/* Right side */}
          <div className="col-lg-5">

            <div className="about-visual">

              <div className="about-circle">
                <span>GIVE</span>
                <span>TOGETHER</span>
                <span>GROW</span>
              </div>

              <div className="about-floating-card">
                <span className="floating-card-icon">✳</span>
                <div>
                  <strong>Collective giving.</strong>
                  <p>Individual contributions. Shared impact.</p>
                </div>
              </div>

              <div className="about-side-note">
                BUILT AROUND COMMUNITY
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
export default Home;

