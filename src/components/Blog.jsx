import { useState } from "react";
import { FaSyncAlt } from "react-icons/fa";
import Reveal from "./Reveal";
import "./Blog.css";

const CARD_DATA = [
  {
    title: "IPB Museum",
    tag: "Campus Heritage",
    text: "Bogor Agricultural Institute's college museum which presents the history of the struggle, establishment, and development of IPB from time to time.",
    image: "/img/museum.jpg",
    expandedText:
      "Visiting the IPB Museum, which chronicles the history of the Bogor Agricultural Institute (IPB), provides valuable insights into the institution's journey of establishment, growth, and contributions to agricultural sciences over time. Gain an understanding of the historical struggles and milestones that shaped IPB into a prominent center for agricultural education and research in Indonesia. Additionally, I acquire knowledge about the pivotal figures, significant achievements, and innovations pioneered by the university. This experience can also inspire a deeper appreciation for the evolution of higher education in agriculture and its role in addressing national and global challenges.",
  },
  {
    title: "Lokasena",
    tag: "Cultural Craft",
    text: "Exploring the culture of the archipelago as well as batik ladle workshops and making clay crafts.",
    image: "/img/loasema.jpg",
    expandedText:
      "Participating in Lokasena, an initiative that explores the rich cultural heritage of the Indonesian culture through batik workshops and clay craftmaking, offers a multifaceted learning experience. Develop practical skills in traditional art forms, such as creating intricate batik designs using wax resist dyeing techniques and crafting functional or decorative items from clay. Furthermore, gain a deeper understanding of Indonesia’s diverse cultural history, artistic expressions, and the significance of these crafts in local traditions and communities. This hands on engagement fosters creativity, cultural appreciation, and an awareness of the importance of preserving intangible cultural heritage.",
  },
  {
    title: "International Education Festival",
    tag: "Global Network",
    text: "An expo designed to connect students with international student organizations and global opportunities.",
    image: "/img/inter fest.jpg",
    expandedText:
        "International Education Festival provides an invaluable opportunity to gain insights into global educational pathways and connect with international student organizations. I acquired knowledge about study abroad programs, scholarships, and institutions worldwide, enabling me to make informed decisions about pursuing education on a global scale. Additionally, I developed cross cultural communication skills by engaging with representatives and peers from diverse cultural backgrounds. This experience not only broadens my academic and career horizons but also enhances my understanding of international collaboration and the value of global networks in today's interconnected world.",
  },
  {
    title: "Puncak Bogor",
    tag: "Community",
    text: "Class bonding and farewell party for medical students at Puncak Bogor.",
    image: "/img/punak.jpg",
    expandedText:
      "Attending a class bonding and farewell party for medical students at Puncak Bogor offers a unique opportunity to strengthen interpersonal connections and foster a sense of camaraderie among peers. Through collaborative activities and informal interactions, build up teamwork, communication, and social skills that are essential for professional and personal growth. Moreover, this activity provides a platform to reflect on shared experiences, celebrate achievements, and build lasting memories in a serene and inspiring environment. Such gatherings can also enhance emotional wellbeing and reinforce a supportive network crucial for navigating future challenges in the medical field.",
  },
  {
    title: "Agrisymphony",
    tag: "Festival & Arts",
    text: "The biggest student festival performance at IPB as a form of collaboration from various student elements that present diversity at IPB University.",
    image: "/img/agsn.jpg",
    expandedText:
      "Agrisymphony offers a dynamic festival to experience and contribute to a vibrant celebration of diversity and collaboration. Gain organizational and teamwork skills by engaging with students from various disciplines and cultural backgrounds to create a unified and impactful event. Moreover, this experience enhance my creativity, event management capabilities, and ability to work effectively in diverse groups. By witnessing and contributing to performances and exhibitions, I will also deepen your appreciation for the cultural and academic diversity that defines the university community, fostering a holistic understanding of inclusive collaboration.",
  },
  {
    title: "Data Mining Workshop",
    tag: "Computer Vision",
    text: "From Pixel to Pattern: A Deep Dive into Computer Vision.",
    image: "/img/data mining.jpg",
    expandedText:
        'Participating in the "From Pixel to Pattern: A Deep Dive into Computer Vision" data mining workshop provides a comprehensive introduction to the principles and techniques of computer vision. Acquire valuable knowledge in image processing, pattern recognition, and machine learning, learning how to extract meaningful insights from visual data. Furthermore, hands on activities and real world applications will enhance my technical skills in utilizing advanced algorithms and tools commonly employed in the field. This workshop also fosters problem solving and analytical abilities, equipping me with the expertise to address complex challenges in industries such as artificial intelligence, healthcare, robotics, and more.',
  },
];

const Blog = () => {
  const [activeCard, setActiveCard] = useState(null);

  const handleCardClick = (index) => {
    setActiveCard((prev) => (prev === index ? null : index));
  };

  return (
    <div className="blog-container">
      <Reveal variant="fade-up" className="editorial-section-head">
        <div>
          <span className="editorial-kicker">04 / Field Notes</span>
          <h2 className="editorial-title">
            My <em>Journey</em>
          </h2>
        </div>
        <p className="editorial-lead">
          Campus experiences, cultural workshops, and technical sessions. Select any entry to flip
          and read the full reflection.
        </p>
      </Reveal>

      <div className="card-container">
        {CARD_DATA.map((card, index) => {
          const isFlipped = activeCard === index;
          return (
            <Reveal
              key={card.title}
              variant="fade-up"
              delay={index * 65}
              className="card-reveal-wrap"
            >
              <div
                className={`card ${isFlipped ? "active" : ""}`}
                role="button"
                tabIndex={0}
                aria-pressed={isFlipped}
                aria-label={`${isFlipped ? "Return to summary" : "Read full note"}: ${card.title}`}
                onClick={() => handleCardClick(index)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    handleCardClick(index);
                  }
                }}
              >
                <div className="card-inner">
                  <div className="card-face card-front" aria-hidden={isFlipped}>
                    <div className="card-image-wrap">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="card-image"
                        loading="lazy"
                      />
                    </div>
                    <div className="card-content">
                      <span className="card-tag">
                        {String(index + 1).padStart(2, "0")} · {card.tag}
                      </span>
                      <h3 className="card-title">{card.title}</h3>
                      <p className="card-text">{card.text}</p>
                      <span className="card-flip-hint">
                        <FaSyncAlt aria-hidden="true" />
                        <span>Read reflection</span>
                      </span>
                    </div>
                  </div>

                  <div className="card-face card-back" aria-hidden={!isFlipped}>
                    <div className="card-back-header">
                      <span className="card-tag">
                        {String(index + 1).padStart(2, "0")} · {card.tag}
                      </span>
                      <h3 className="card-title">{card.title}</h3>
                    </div>
                    <p className="card-back-text">{card.expandedText}</p>
                    <span className="card-flip-hint">
                      <FaSyncAlt aria-hidden="true" />
                      <span>Return</span>
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
};

export default Blog;
