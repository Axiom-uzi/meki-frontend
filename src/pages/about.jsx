

function About() {
  return (
    <main className="about-page">

      {/* About hero */}
      <section className="about-hero">
        <div className="container">

          <span className="section-tag">
            GET TO KNOW MEKI
          </span>

          <h1>
            Community has always been
            <br />
            our greatest <span>resource.</span>
          </h1>

          <p>
            MEKI brings people, groups and organisations
            together through a shared platform for fundraising,
            collaboration and collective giving.
          </p>

        </div>
      </section>

      {/* The idea behind MEKI */}
<section className="about-idea-section">
  <div className="container">

    <div className="row align-items-center g-5">

      {/* Introduction */}
      <div className="col-lg-5">

        <span className="section-tag">
          THE IDEA BEHIND MEKI
        </span>

        <h2>
          Giving has always been
          <span> a collective effort.</span>
        </h2>

      </div>

      {/* Explanation */}
      <div className="col-lg-7">

        <p className="about-idea-text">
          Across communities, people come together to support
          causes that matter. Whether it's raising funds for a
          neighbour, supporting a school project or organising
          a charitable initiative, collective generosity has
          always been part of how we move forward.
        </p>

        <p className="about-idea-text">
          MEKI builds on this spirit by providing a shared
          digital platform where individuals, groups and
          organisations can create campaigns, bring supporters
          together and follow their collective progress.
        </p>

      </div>

    </div>

  </div>
</section>
{/* Community and causes */}
<section className="about-community-section">
  <div className="container">

    <div className="section-heading text-center">

      <span className="section-tag">
        WHO WE BRING TOGETHER
      </span>

      <h2>
        Different communities.
        <br />
        <span>One shared purpose.</span>
      </h2>

      <p>
        From organised groups to everyday individuals,
        collective giving takes many forms.
      </p>

    </div>

    <div className="row g-4 mt-4">

      <div className="col-md-6 col-lg-4">
        <div className="about-community-card">
          <span>01</span>
          <h3>Service Organisations</h3>
          <p>
            Rotary Clubs, service groups and community
            initiatives working towards meaningful change.
          </p>
        </div>
      </div>

      <div className="col-md-6 col-lg-4">
        <div className="about-community-card">
          <span>02</span>
          <h3>Churches & Charity</h3>
          <p>
            Church charity programmes, outreach activities
            and faith-based community support.
          </p>
        </div>
      </div>

      <div className="col-md-6 col-lg-4">
        <div className="about-community-card">
          <span>03</span>
          <h3>Chamas & Groups</h3>
          <p>
            Informal support networks, savings groups
            and people working towards shared goals.
          </p>
        </div>
      </div>

      <div className="col-md-6 col-lg-4">
        <div className="about-community-card">
          <span>04</span>
          <h3>Education & Youth</h3>
          <p>
            School projects, scholarships, educational
            programmes and youth initiatives.
          </p>
        </div>
      </div>

      <div className="col-md-6 col-lg-4">
        <div className="about-community-card">
          <span>05</span>
          <h3>Personal Causes</h3>
          <p>
            Medical assistance, emergency support
            and important personal milestones.
          </p>
        </div>
      </div>

      <div className="col-md-6 col-lg-4">
        <div className="about-community-card">
          <span>06</span>
          <h3>Community Projects</h3>
          <p>
            Neighbourhood improvements, local development
            and initiatives that bring people together.
          </p>
        </div>
      </div>

    </div>

  </div>
</section>

        {/* Mission and vision */}
<section className="about-purpose-section">
  <div className="container">

    <div className="row g-4">

      {/* Mission */}
      <div className="col-lg-6">
        <div className="purpose-card mission-card">

          <span className="purpose-label">OUR MISSION</span>

          <h2>
            Making collective giving
            <span> easier and more accessible.</span>
          </h2>

          <p>
            To empower individuals, groups and organisations
            with a platform that makes fundraising, community
            participation and collective support easier to organise.
          </p>

          <span className="purpose-number">01</span>

        </div>
      </div>

      {/* Vision */}
      <div className="col-lg-6">
        <div className="purpose-card vision-card">

          <span className="purpose-label">OUR VISION</span>

          <h2>
            A world where
            <span> generosity connects us all.</span>
          </h2>

          <p>
            To build a connected culture of giving where
            communities can come together, support meaningful
            causes and turn shared ambitions into real progress.
          </p>

          <span className="purpose-number">02</span>

        </div>
      </div>

    </div>

  </div>
</section>

    </main>
  );
}

export default About;