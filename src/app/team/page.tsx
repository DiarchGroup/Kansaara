import React from 'react';
import Link from 'next/link';

export default function TeamPage() {
  const leadership = [
    {
      name: "Artisan Ram Lal",
      role: "Master Bronze Craftsman",
      description: "A 5th generation Kansa smith with 45 years of experience in sand-casting and hand-burnishing bell metals. Recipient of national craft honors.",
      image: "/images/artisan_working.png"
    },
    {
      name: "Artisan Gurpreet Singh",
      role: "Lead Copper Smith",
      description: "Specializes in high-gauge hammered copper dispensers and bottles. Keeps the UNESCO-listed Thathera legacy alive in his Punjab workshop.",
      image: "/images/artisan_working.png" // Reuse
    },
    {
      name: "Meera Sen",
      role: "Chief Design Director",
      description: "An alumna of NID, Meera designs contemporary shapes that fit modern homes while maintaining the dimensional specs required for copper health benefits.",
      image: "/images/artisan_working.png" // Reuse
    },
    {
      name: "Kabir Mehta",
      role: "Co-Founder & CEO",
      description: "Kabir founded Kansaara to build a fair-trade digital bridge between Indian artisan hubs and global kitchens, helping preserve fading craft guilds.",
      image: "/images/artisan_working.png" // Reuse
    }
  ];

  const operations = [
    {
      name: "Dinesh Thathera",
      role: "Master of Kalai (Tin-Lining)",
      description: "Applies traditional molten-tin barriers to our brass kadhais and topias to ensure cooking safety."
    },
    {
      name: "Sukhwinder Kaur",
      role: "Lead Burnisher & Polisher",
      description: "Ensures that every piece of Kansa cookware carries its signature ringing resonance and golden lustre."
    },
    {
      name: "Amit Verma",
      role: "Ethical Metal Sourcing Head",
      description: "Audits copper, tin, and zinc smelting sites to ensure 100% toxin-free raw materials."
    },
    {
      name: "Rohan Dev",
      role: "Guild Welfare & Liaison",
      description: "Manages fair wages, health insurance, and eco-friendly induction furnace rollouts in local hubs."
    }
  ];

  return (
    <div>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container reveal">
          <div className="crumb">Home / The Team</div>
          <h1>The Hands behind the <em>Hammer</em></h1>
          <p className="lede">
            Meet the master metal smiths, designers, and community builders who bring the 
            heritage of Kansaara to life. We work directly with artisan guilds to preserve 
            a UNESCO craft legacy.
          </p>
        </div>
      </section>

      {/* Leadership / Master Craftsmen */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="section-num">[ CRAFT MASTERS ]</span>
            <h2>Guild <em>Leadership</em></h2>
          </div>

          <div className="leadership reveal-stagger">
            {leadership.map((member, idx) => (
              <div key={idx} className="lead">
                <div
                  className="lead-img placeholder"
                  style={{
                    backgroundImage: `url("${member.image}")`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />
                <div className="lead-body">
                  <span className="mono-role">{member.role}</span>
                  <h3>{member.name}</h3>
                  <p>{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Operations / Local Artisans */}
      <section className="section" style={{ background: 'var(--paper-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <div className="section-head reveal">
            <span className="section-num">[ KEY CRAFTSMEN ]</span>
            <h2>Guild <em>Operations</em></h2>
          </div>

          <div className="ops reveal-stagger">
            {operations.map((member, idx) => (
              <div key={idx} className="op">
                <span className="mono">GUILD ARTISAN</span>
                <h3>{member.name}</h3>
                <span className="eyebrow" style={{ fontSize: '10px', color: 'var(--brand-gold)', display: 'block', margin: '8px 0' }}>
                  {member.role}
                </span>
                <p>{member.description}</p>
              </div>
            ))}
          </div>

          {/* Shared CTA Line */}
          <div className="cta-line reveal" style={{ marginTop: '64px' }}>
            <div>
              <h3 className="serif" style={{ fontSize: '24px' }}>Would you like to visit our workshops?</h3>
              <p style={{ color: 'var(--silver)', fontSize: '14px', marginTop: '4px' }}>
                We host live hand-beating workshops and heritage tours in Panchkula and Delhi NCR.
              </p>
            </div>
            <div>
              <Link href="/contact" className="btn">
                Book a Visit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
