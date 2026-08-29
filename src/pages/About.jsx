import SEO from '../components/SEO'
import { team } from '../data/siteData'
import { placeholderImg } from '../utils/placeholder'
import '../styles/about.css'

const storyImage1 = placeholderImg({
  width: 800,
  height: 600,
  label: 'After-School Coding Program',
  bg: '#F6E6C2',
  fg: '#6E2C2C',
})

const storyImage2 = placeholderImg({
  width: 800,
  height: 600,
  label: 'Two Products, Two Needs',
  bg: '#EADFC8',
  fg: '#6E2C2C',
})

export default function About() {
  return (
    <>
      <SEO
        title="Our Story"
        description="Meet the founders of Qhazi LTD and learn how two questions from Kenyan students became two products: Careers Lingo and TakeOff."
        path="/about"
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About Qhazi</span>
          <h1>Two founders. Two questions. One mission.</h1>
          <p className="lede">
            How a shared curiosity about students' futures became Qhazi LTD.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="story-block">
            <div className="story-block-image">
              <img
                src={storyImage1}
                alt="Placeholder photo from an early after-school coding and robotics session"
                width="800"
                height="600"
              />
            </div>
            <div className="story-block-copy">
              <span className="eyebrow">How It Started</span>
              <h2>Two founders, one shared question</h2>
              <p>
                Qhazi's founders, Sharleen Paskalia and Vanessa Wambui, met studying
                statistics at university. On the side, they ran after-school coding and
                robotics programs in schools across Nairobi and the country, from
                well-resourced schools to seriously under-resourced ones.
              </p>
              <p>
                Students kept asking the same questions. What career can this actually
                become? How do I make money from this? Is this even a good path for me?
                At the same time, Sharleen and Vanessa were discovering entrepreneurship
                and freelancing as answers of their own, and realized students everywhere
                were asking these questions with nobody around to answer them.
              </p>
            </div>
          </div>

          <div className="story-block">
            <div className="story-block-copy">
              <span className="eyebrow">Two Needs, Two Products</span>
              <h2>Built for two distinct gaps</h2>
              <p>
                Digging deeper, the founders found two distinct gaps behind those
                questions. Some students had never been exposed to entrepreneurship or
                innovation, and were leaving school without ever finding out if they had
                it in them to build something. Others just wanted clarity and validation —
                "I want to be a doctor, is that a good choice, what else is out there."
              </p>
              <p>
                So Qhazi built one product for each. TakeOff takes students from idea to
                product, building real confidence through building something real.
                Careers Lingo gives students structured guidance and validation for the
                path ahead.
              </p>
            </div>
            <div className="story-block-image">
              <img
                src={storyImage2}
                alt="Placeholder photo representing Qhazi's two products"
                width="800"
                height="600"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container">
          <div className="section-head section-head--center" style={{ margin: '0 auto 40px' }}>
            <span className="eyebrow">Team</span>
            <h2>Meet the founders</h2>
          </div>
          <div className="team-grid">
            {team.map((member) => (
              <div className="card team-card" key={member.name}>
                <div className="team-card-photo">
                  <img
                    src={member.photo}
                    alt={`Headshot placeholder for ${member.name}`}
                    width="400"
                    height="400"
                  />
                </div>
                <h3>{member.name}</h3>
                <div className="role">{member.role}</div>
                <p className="bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
