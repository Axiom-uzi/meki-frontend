

import { useState } from "react";

function Campaigns() {
    const [activeTab, setActiveTab] = useState("story");

    const campaign = {
        category: "COMMUNITY DEVELOPMENT",
        status: "ACTIVE",
        title: "Building a better future, together.",
        subtitle:
            "Help us create opportunities and make a lasting difference in our community.",
        raised: 125000,
        target: 200000,
        supporters: 48,
        daysLeft: 12,
        image: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=1200",
    };

    const progress = Math.round(
        (campaign.raised / campaign.target) * 100
    );

    const supporters = [
        { name: "James M.", amount: "KSh 5,000" },
        { name: "Sarah K.", amount: "KSh 2,500" },
        { name: "David O.", amount: "KSh 1,000" },
        { name: "Anonymous", amount: "KSh 500" },
    ];

    return (
        <div className="campaign-page">

            {/* NAVIGATION */}
            <nav className="campaign-navbar">
                <div className="campaign-logo">
                    MEKI<span>.</span>
                </div>

                <div className="campaign-navlinks">
                    <a href="/">Home</a>
                    <a href="/campaigns" className="active">Campaigns</a>
                    <a href="/about">About</a>
                </div>

                <button className="campaign-profile">
                    My Account ↗
                </button>
            </nav>


            {/* CAMPAIGN HERO */}
            <section className="campaign-hero">

                <div className="campaign-hero-content">

                    <div className="campaign-labels">
                        <span className="campaign-category">
                            {campaign.category}
                        </span>

                        <span className="campaign-status">
                            ● {campaign.status}
                        </span>
                    </div>

                    <h1>{campaign.title}</h1>

                    <p>{campaign.subtitle}</p>

                    <div className="campaign-meta">
                        <span>◉ {campaign.supporters} supporters</span>
                        <span>◷ {campaign.daysLeft} days remaining</span>
                    </div>

                </div>

                <div className="campaign-hero-image">
                    <img src={campaign.image} alt="Community campaign" />
                </div>

            </section>


            {/* CAMPAIGN CONTENT */}
            <section className="campaign-content">

                <div className="campaign-main">

                    {/* TABS */}
                    <div className="campaign-tabs">

                        <button
                            className={activeTab === "story" ? "selected" : ""}
                            onClick={() => setActiveTab("story")}
                        >
                            Campaign story
                        </button>

                        <button
                            className={activeTab === "updates" ? "selected" : ""}
                            onClick={() => setActiveTab("updates")}
                        >
                            Updates
                        </button>

                        <button
                            className={activeTab === "supporters" ? "selected" : ""}
                            onClick={() => setActiveTab("supporters")}
                        >
                            Supporters
                        </button>

                    </div>


                    {/* STORY */}
                    {activeTab === "story" && (
                        <div className="campaign-story">

                            <span className="section-eyebrow">
                                THE PURPOSE
                            </span>

                            <h2>Small contributions. Lasting impact.</h2>

                            <p>
                                Every community has the potential to achieve
                                something extraordinary when people come together.
                            </p>

                            <p>
                                This campaign aims to bring individuals together
                                to support a community development initiative.
                                Through collective contributions, we can create
                                opportunities, improve lives and build something
                                meaningful for future generations.
                            </p>

                            <p>
                                Whether you contribute a little or a lot,
                                your participation matters. Every contribution
                                brings us one step closer to our shared goal.
                            </p>

                            <div className="campaign-quote">
                                "Together, we can achieve more than we ever
                                could alone."
                            </div>

                        </div>
                    )}


                    {/* UPDATES */}
                    {activeTab === "updates" && (
                        <div className="campaign-updates">

                            <span className="section-eyebrow">
                                CAMPAIGN ACTIVITY
                            </span>

                            <h2>Latest updates</h2>

                            <div className="update-item">
                                <span className="update-dot"></span>
                                <div>
                                    <small>29 NOVEMBER 2026</small>
                                    <h4>Campaign is underway!</h4>
                                    <p>
                                        Thank you to everyone who has contributed
                                        towards making this initiative possible.
                                    </p>
                                </div>
                            </div>

                            <div className="update-item">
                                <span className="update-dot"></span>
                                <div>
                                    <small>27 NOVEMBER 2026</small>
                                    <h4>Our campaign has launched.</h4>
                                    <p>
                                        We are officially inviting the community
                                        to participate.
                                    </p>
                                </div>
                            </div>

                        </div>
                    )}


                    {/* SUPPORTERS */}
                    {activeTab === "supporters" && (
                        <div className="campaign-supporters">

                            <span className="section-eyebrow">
                                OUR COMMUNITY
                            </span>

                            <h2>People making it happen.</h2>

                            {supporters.map((person, index) => (
                                <div className="supporter-item" key={index}>
                                    <div className="supporter-avatar">
                                        {person.name.charAt(0)}
                                    </div>

                                    <div className="supporter-name">
                                        {person.name}
                                    </div>

                                    <strong>{person.amount}</strong>
                                </div>
                            ))}

                        </div>
                    )}

                </div>


                {/* CONTRIBUTION SIDEBAR */}
                <aside className="campaign-sidebar">

                    <div className="contribution-card">

                        <span className="section-eyebrow">
                            CAMPAIGN PROGRESS
                        </span>

                        <h2>
                            KSh {campaign.raised.toLocaleString()}
                        </h2>

                        <p className="raised-label">
                            raised of KSh {campaign.target.toLocaleString()}
                        </p>

                        <div className="progress-track">
                            <div
                                className="progress-fill"
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>

                        <div className="progress-details">
                            <strong>{progress}%</strong>
                            <span>of target reached</span>
                        </div>

                        <hr />

                        <div className="campaign-stats">
                            <div>
                                <strong>{campaign.supporters}</strong>
                                <span>Supporters</span>
                            </div>

                            <div>
                                <strong>{campaign.daysLeft}</strong>
                                <span>Days left</span>
                            </div>
                        </div>

                        <button
                            className="contribute-button"
                            onClick={() =>
                                alert("Contribution functionality coming soon!")
                            }
                        >
                            Contribute to campaign ↗
                        </button>

                        <p className="secure-note">
                            Your contribution makes a difference.
                        </p>

                    </div>


                    {/* CAMPAIGN INFORMATION */}
                    <div className="campaign-info-card">

                        <span className="section-eyebrow">
                            CAMPAIGN INFORMATION
                        </span>

                        <div className="info-row">
                            <span>Campaign ID</span>
                            <strong>MEKI-001</strong>
                        </div>

                        <div className="info-row">
                            <span>Category</span>
                            <strong>Community</strong>
                        </div>

                        <div className="info-row">
                            <span>Status</span>
                            <strong className="active-status">Active</strong>
                        </div>

                    </div>

                </aside>

            </section>


            {/* FOOTER */}
            <footer className="campaign-footer">
                <div className="campaign-logo">
                    MEKI<span>.</span>
                </div>

                <p>Community has always been our greatest resource.</p>

                <span>© 2026 MEKI. All rights reserved.</span>
            </footer>

        </div>
    );
}

export default Campaigns;