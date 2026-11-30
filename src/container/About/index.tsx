import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { Container } from "react-bootstrap";

const Section = styled.section`
  padding: 80px 0 100px 0;
  background-color: var(--bg-canvas);
`;

const SectionHeader = styled.div`
  margin-bottom: 40px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--rule-hairline);
`;

const SectionTitle = styled.h2`
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 3.25rem);
  font-weight: 400;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  margin: 0;
`;

// Subsection Wrapper
const SubSection = styled.div`
  margin-bottom: 60px;
`;

const SubHeader = styled.h3`
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 12px;

  &::after {
    content: "";
    flex-grow: 1;
    height: 1px;
    background-color: var(--rule-subtle);
  }
`;

// Experience Hairline Rows
const ExpRow = styled.div`
  padding: 20px 0;
  border-bottom: 1px solid var(--rule-subtle);
  display: flex;
  gap: 30px;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: var(--hover-row);
  }

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 8px;
  }
`;

const ExpDate = styled.div`
  width: 170px;
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.05em;
  color: var(--accent);
`;

const ExpContent = styled.div`
  flex-grow: 1;
`;

const ExpRole = styled.div`
  font-family: var(--font-body);
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;

  span {
    color: var(--text-muted);
    font-weight: 400;
  }
`;

const ExpOutcome = styled.div`
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--text-muted);
  line-height: 1.55;
`;

// Plain Text Info Styling
const PlainTextBlock = styled.div`
  font-family: var(--font-body);
  font-size: 15px;
  line-height: 1.7;
  color: var(--text-muted);

  p {
    margin-bottom: 14px;
  }

  strong {
    color: var(--text-primary);
    font-weight: 600;
  }
`;

// Skills Grouped into 3 Lines
const SkillLine = styled.div`
  font-family: var(--font-body);
  font-size: 14px;
  line-height: 1.8;
  color: var(--text-muted);
  padding: 10px 0;
  border-bottom: 1px solid var(--rule-subtle);

  strong {
    font-family: var(--font-mono);
    font-size: 13px;
    letter-spacing: 0.05em;
    color: var(--text-primary);
    display: inline-block;
    width: 200px;

    @media (max-width: 768px) {
      display: block;
      width: auto;
      margin-bottom: 4px;
    }
  }
`;

// Contact Elements
const ContactBlock = styled.div`
  padding-top: 40px;
  border-top: 1px solid var(--rule-hairline);
  margin-top: 80px;
`;

const LargeEmail = styled.a`
  font-family: var(--font-display);
  font-size: clamp(2rem, 5vw, 4.25rem);
  font-weight: 400;
  letter-spacing: -0.025em;
  color: var(--text-primary);
  text-decoration: none;
  display: inline-block;
  margin-bottom: 24px;
  transition: color 0.15s ease;

  &:hover {
    color: var(--accent);
    text-decoration: none;
  }
`;

const ContactLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.04em;
  margin-bottom: 60px;

  a {
    color: var(--text-primary);
    text-decoration: none;
    position: relative;
    transition: color 0.15s ease;

    &::after {
      content: "";
      position: absolute;
      bottom: -2px;
      left: 0;
      width: 100%;
      height: 1px;
      background-color: var(--rule-hairline);
      transition: background-color 0.15s ease;
    }

    &:hover {
      color: var(--accent);
      text-decoration: none;

      &::after {
        background-color: var(--accent);
      }
    }
  }

  .separator {
    color: var(--text-faint);
  }
`;

const FooterLine = styled.div`
  padding-top: 24px;
  border-top: 1px solid var(--rule-subtle);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.05em;
  color: var(--text-faint);

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
`;

const About: React.FC = () => {
  const [islamabadTime, setIslamabadTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format time in Asia/Karachi (Islamabad, UTC+5)
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Karachi",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(now);
      setIslamabadTime(formatted);
    };

    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Section id="about">
      <Container>
        {/* (A) EXPERIENCE AS HAIRLINE ROWS */}
        <SubSection id="experience">
          <SectionHeader>
            <SectionTitle>Experience &amp; Background</SectionTitle>
          </SectionHeader>

          <SubHeader>Experience</SubHeader>

          <ExpRow>
            <ExpDate>Jun 2026 – Aug 2026</ExpDate>
            <ExpContent>
              <ExpRole>
                Full-Stack Software Engineering Intern · <span>GreenAI — National Aerospace Science &amp; Technology Park (NASTP), Rawalpindi</span>
              </ExpRole>
              <ExpOutcome>
                Redesigned and rebuilt GreenAI&apos;s public production platform (greenai.org.pk) end-to-end into a dynamic, database-driven full-stack application. Built an ASP.NET Core Web API backend with structured DTOs and SQL Server; extended the Next.js/React frontend with TypeScript, Tailwind CSS, and GSAP; architected a four-container Docker Compose deployment with zero open inbound ports via an outbound-only Cloudflare Tunnel over Anycast DNS; appointed lead developer for official technical planning visit to Sines NUST.
              </ExpOutcome>
            </ExpContent>
          </ExpRow>

          <ExpRow>
            <ExpDate>Ongoing</ExpDate>
            <ExpContent>
              <ExpRole>
                Lab Engineer (Nominated) · <span>PIEAS, Islamabad</span>
              </ExpRole>
              <ExpOutcome>
                Nominated as lab engineer to conduct laboratory sessions and mentor junior undergraduate students.
              </ExpOutcome>
            </ExpContent>
          </ExpRow>

          <ExpRow>
            <ExpDate>2024 – Present</ExpDate>
            <ExpContent>
              <ExpRole>
                Co-Founder, Event Secretary &amp; President · <span>PIEAS E-Gaming Club (E-Sport Society)</span>
              </ExpRole>
              <ExpOutcome>
                Co-founded the society in 2024, served as Event Secretary (2024–2025), and currently lead as President (2026–present), organizing campus-wide and online e-sports tournaments.
              </ExpOutcome>
            </ExpContent>
          </ExpRow>
        </SubSection>

        {/* (B) EDUCATION WITH CGPA AND COURSEWORK */}
        <SubSection>
          <SubHeader>Education &amp; Languages</SubHeader>
          <PlainTextBlock>
            <p>
              <strong>B.S. Computer and Information Sciences</strong><br />
              Pakistan Institute of Engineering &amp; Applied Sciences (PIEAS), Islamabad, Pakistan<br />
              <span style={{ color: "var(--accent)", fontFamily: "var(--font-mono)", fontSize: "13px" }}>
                Sep 2023 – June 2027 (Expected) · CGPA: 3.76 / 4.00
              </span>
            </p>
            <p>
              <strong>Main Subjects:</strong> Computer Vision, Introduction to AI, Natural Language Processing,
              Parallel &amp; Distributed Programming, Relational Databases, Probability &amp; Statistics,
              Linear Algebra, Discrete Mathematics, Data Structures &amp; Algorithms, Computer Security,
              Software Engineering.
            </p>
            <p>
              <strong>Languages:</strong> Urdu (Native) · English (IELTS Overall Band 8.0 / CEFR C1) · German (CEFR A1, Beginner)
            </p>
          </PlainTextBlock>
        </SubSection>

        {/* (C) SKILLS IN THREE PLAIN-TEXT LINES (NO ICONS, NO BARS) */}
        <SubSection>
          <SubHeader>Technical Skills</SubHeader>
          <SkillLine>
            <strong>Robotics, CV &amp; AI</strong>
            Robot Perception, Monocular Visual Odometry &amp; SLAM, 3D Reconstruction (MonST3R), Occupancy Mapping, YOLOv8/26, RF-DETR, PyTorch, TensorFlow, Scikit-learn, Hugging Face Transformers, OpenCV, CUDA, ONNX, TensorRT, CVAT, LLMs &amp; RAG
          </SkillLine>
          <SkillLine>
            <strong>Languages &amp; Data</strong>
            Python, C#, JavaScript / TypeScript, SQL, Pandas, NumPy, SQL Server, MySQL, MongoDB
          </SkillLine>
          <SkillLine>
            <strong>Full-Stack &amp; 3D</strong>
            Next.js, React, ASP.NET Core, Blazor, Node.js, Docker, Docker Compose, Cloudflare Tunnel, Git, GitHub Actions, Unity (C#), AR Foundation
          </SkillLine>
        </SubSection>

        {/* (D) CERTIFICATIONS AS A SIMPLE LIST */}
        <SubSection>
          <SubHeader>Certifications</SubHeader>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              fontFamily: "var(--font-body)",
              fontSize: "14px",
              color: "var(--text-muted)",
              lineHeight: 1.8,
            }}
          >
            <li>· Computer Vision YOLOv8 &amp; Natural Language Processing</li>
            <li>· Python for AI/ML &amp; Supervised Learning using Scikit-Learn</li>
            <li>· Full Stack Web Development · ASP.NET / .NET Core · SQL Server</li>
            <li>· Unity 3D Game Development &amp; GameCraft Bootcamp (Google Developer Groups)</li>
          </ul>
        </SubSection>

        {/* (E) PLAIN & SPECIFIC FIRST-PERSON ABOUT */}
        <SubSection>
          <SubHeader>About</SubHeader>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "16px",
              color: "var(--text-muted)",
              lineHeight: 1.75,
              maxWidth: "800px",
            }}
          >
            I am a final-year B.S. Computer and Information Sciences student at PIEAS (CGPA 3.76/4.00, IELTS 8.0) with hands-on experience in robot perception, monocular visual SLAM, real-time sensor-to-control software pipelines, and LLM/RAG systems built on domain knowledge bases. I lead the perception and visual SLAM module of a final year project using a simulated 3D environment as an analogue of GPS-denied robotic navigation, and am extending a published industrial QA LLM/RAG system under faculty supervision. Previously, I rebuilt GreenAI&apos;s production platform at NASTP using Next.js, ASP.NET Core, SQL Server, and Docker Compose. I am motivated to contribute to human-centred robotics research, legged-robot control, and humanoid robot memory.
          </p>
        </SubSection>

        {/* (F) CONTACT & FOOTER */}
        <ContactBlock id="contact">
          <SubHeader>Contact</SubHeader>
          <div>
            <LargeEmail href="mailto:umer.shehzad2004@gmail.com">
              umer.shehzad2004@gmail.com ↗
            </LargeEmail>
          </div>

          <ContactLinks>
            <a
              href="https://github.com/MuhmmadUmerShehzad"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <span className="separator">/</span>
            <a
              href="https://www.linkedin.com/in/m-umer-shehzad/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <span className="separator">/</span>
            <a
              href="/Muhammad_Umer_Shehzad_CV.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Download Résumé (PDF) ↓
            </a>
            <span className="separator">/</span>
            <a
              href="/Muhammad_Umer_Shehzad_CV.docx"
              download="Muhammad_Umer_Shehzad_CV.docx"
            >
              Download Résumé (DOCX) ↓
            </a>
          </ContactLinks>

          <FooterLine>
            <div>
              © {new Date().getFullYear()} Muhammad Umer Shehzad · Built with React &amp; TypeScript
            </div>
            <div>
              Islamabad · local time {islamabadTime || "--:--"}
            </div>
          </FooterLine>
        </ContactBlock>
      </Container>
    </Section>
  );
};

export default About;
