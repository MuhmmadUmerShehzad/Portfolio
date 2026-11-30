import React from "react";
import styled from "styled-components";
import { Container, Row, Col } from "react-bootstrap";

const Section = styled.section`
  padding: 80px 0;
  background-color: var(--bg-canvas);
`;

const SectionHeader = styled.div`
  margin-bottom: 40px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--rule-hairline);
  display: flex;
  justify-content: space-between;
  align-items: baseline;
`;

const SectionTitle = styled.h2`
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 3.25rem);
  font-weight: 400;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  margin: 0;
`;

const SectionCount = styled.span`
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-muted);
  letter-spacing: 0.05em;
`;

// Full-Width Case Study Row
const CaseStudyRow = styled.div`
  padding: 60px 0;
  border-bottom: 1px solid var(--rule-hairline);
  transition: background-color 0.2s ease;

  &:hover {
    background-color: var(--hover-row);
  }
`;

const IndexLabel = styled.div`
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.08em;
  color: var(--accent);
  margin-bottom: 12px;
`;

const CaseTitle = styled.h3`
  font-family: var(--font-display);
  font-size: clamp(2rem, 3.5vw, 3rem);
  font-weight: 400;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  margin-bottom: 14px;
`;

const CaseSummary = styled.p`
  font-family: var(--font-body);
  font-size: 16px;
  color: var(--text-muted);
  line-height: 1.6;
  margin-bottom: 24px;
  max-width: 620px;
`;

const SpecBlock = styled.div`
  font-family: var(--font-body);
  font-size: 14px;
  line-height: 1.65;
  margin-bottom: 24px;
  padding-left: 16px;
  border-left: 2px solid var(--rule-hairline);
  max-width: 620px;

  .line {
    margin-bottom: 8px;
    color: var(--text-muted);
    strong {
      color: var(--text-primary);
      font-weight: 600;
      margin-right: 6px;
    }
  }
`;

const StackLine = styled.div`
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.04em;
  color: var(--text-muted);
  margin-bottom: 24px;
`;

const LinksRow = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  font-family: var(--font-mono);
  font-size: 13px;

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

const ImageContainer = styled.div`
  border: 1px solid var(--rule-hairline);
  background: var(--bg-surface);
  border-radius: var(--radius-subtle);
  overflow: hidden;
  height: 100%;
  min-height: 260px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.2s ease;

  img {
    width: 100%;
    height: auto;
    display: block;
    object-fit: cover;
  }

  &:hover {
    border-color: var(--accent);
  }
`;

// "More Work" Index Table
const TableHeader = styled.div`
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
  padding: 16px 8px;
  border-bottom: 1px solid var(--rule-hairline);
  display: flex;
  align-items: center;
`;

const TableRow = styled.div`
  font-family: var(--font-body);
  font-size: 14px;
  padding: 16px 8px;
  border-bottom: 1px solid var(--rule-subtle);
  display: flex;
  align-items: center;
  transition: background-color 0.15s ease, color 0.15s ease;

  &:hover {
    background-color: var(--hover-row);

    .project-name {
      color: var(--accent);
    }
    .project-link {
      color: var(--accent);
    }
  }
`;

const ColYear = styled.div`
  width: 70px;
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-faint);
`;

const ColProject = styled.div`
  width: 280px;
  flex-shrink: 0;
  color: var(--text-primary);
  font-weight: 500;
  transition: color 0.15s ease;

  @media (max-width: 768px) {
    width: 200px;
  }
`;

const ColStack = styled.div`
  flex-grow: 1;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-muted);

  @media (max-width: 768px) {
    display: none;
  }
`;

const ColLink = styled.div`
  width: 80px;
  flex-shrink: 0;
  text-align: right;
  font-family: var(--font-mono);
  font-size: 12px;

  a {
    color: var(--text-muted);
    text-decoration: none;
    transition: color 0.15s ease;

    &:hover {
      color: var(--accent);
    }
  }
`;

const moreWorkIndex = [
  {
    year: "2025",
    name: "Urdu Hate Speech Detection",
    stack: "Python / Scikit-learn / N-grams / TF-IDF",
    link: "https://github.com/MuhmmadUmerShehzad/Urdu-Hate-Speech-Detection---NUHONS-Dataset",
  },
  {
    year: "2025",
    name: "Fake News Detection (Urdu)",
    stack: "Python / Scikit-learn / Logistic Regression / Naive Bayes / SVM",
    link: "https://github.com/MuhmmadUmerShehzad/N-Gram-Language-Models-and-Urdu-Fake-News-Detection",
  },
  {
    year: "2025",
    name: "Unity AR 3D Model Generation",
    stack: "Unity / AR Foundation / C# / Dynamic Spawning",
    link: "https://github.com/MuhmmadUmerShehzad/Unity-AR-3D-Model-Generation-",
  },
  {
    year: "2024",
    name: "Quiz Management System",
    stack: "ASP.NET Core / Blazor / SQL Server / RBAC & JWT / C#",
    link: "https://github.com/MuhmmadUmerShehzad/QuizManagementSystem",
  },
  {
    year: "2024",
    name: "PVFC Furniture Order System",
    stack: "ASP.NET / VB.NET / Minimal API / Blazor / SQL Server",
    link: "https://github.com/MuhmmadUmerShehzad/Furniture-Company-Website",
  },
  {
    year: "2024",
    name: "Arcade Racing Simulation",
    stack: "Unity 3D / Cinemachine / Vehicle Physics (60 FPS)",
    link: "https://github.com/MuhmmadUmerShehzad",
  },
  {
    year: "2024",
    name: "Transformer vs. CNN Image Classifier",
    stack: "Python / PyTorch / Hugging Face / ViT",
    link: "https://github.com/MuhmmadUmerShehzad",
  },
  {
    year: "2024",
    name: "Secure Password Manager",
    stack: "React / Node.js / MongoDB",
    link: "https://github.com/MuhmmadUmerShehzad/Password-Manager-React-App",
  },
  {
    year: "2023",
    name: "Kitchen Chaos",
    stack: "Unity 3D / C# / Mechanics & Physics",
    link: "https://github.com/MuhmmadUmerShehzad/Unity-Project-1",
  },
  {
    year: "2023",
    name: "Lunar Lander",
    stack: "Unity 2D / Vector Physics / Fuel Mechanics",
    link: "https://github.com/MuhmmadUmerShehzad/Unity-Game-05",
  },
  {
    year: "2023",
    name: "Dodge the Ball",
    stack: "Unity / C# / AI State Scripting",
    link: "https://github.com/MuhmmadUmerShehzad/Dodge-the-Ball",
  },
  {
    year: "2023",
    name: "Spotify Player Interface",
    stack: "HTML5 / CSS3 / JavaScript",
    link: "https://github.com/MuhmmadUmerShehzad/HTML-CSS-JavaScript",
  },
  {
    year: "2023",
    name: "ToDo Task Manager",
    stack: "React / Vite / TypeScript",
    link: "https://github.com/MuhmmadUmerShehzad/React-Vite-App",
  },
];

const Projects: React.FC = () => {
  return (
    <Section id="work">
      <Container>
        <SectionHeader>
          <SectionTitle>Selected Work</SectionTitle>
          <SectionCount>[ 03 FEATURED / 13 TOTAL ]</SectionCount>
        </SectionHeader>

        {/* 01: FINAL YEAR PROJECT (FYP FIRST) */}
        <CaseStudyRow>
          <Row className="align-items-center">
            <Col lg={7} className="mb-4 mb-lg-0">
              <IndexLabel>01 // FINAL YEAR PROJECT · PIEAS (ONGOING)</IndexLabel>
              <CaseTitle>
                Vision-Based Autonomous Agent (Perception &amp; Visual SLAM)
              </CaseTitle>
              <CaseSummary>
                Perception and monocular visual SLAM for a vision-only autonomous agent acting in a
                simulated 3D environment (Counter-Strike 2) from raw screen pixels, as an analogue of
                GPS-denied unmanned ground vehicle navigation.
              </CaseSummary>

              <SpecBlock>
                <div className="line">
                  <strong>Problem:</strong> GPS-denied environments prevent traditional localization, requiring real-time spatial mapping and perception from raw monocular pixels with zero telemetry or pre-built maps.
                </div>
                <div className="line">
                  <strong>Built:</strong> Custom 3,230-frame CVAT-annotated dataset benchmarking YOLOv8, YOLO26, and RF-DETR with GPU acceleration (ONNX/TensorRT); monocular visual odometry and dense 3D reconstruction (MonST3R, optical flow, PnP-RANSAC) feeding an egocentric probabilistic occupancy grid via shared-memory IPC.
                </div>
                <div className="line">
                  <strong>Outcome:</strong> Dual-rate real-time pipeline running object detection at 60 Hz alongside visual SLAM at 7.5–10 Hz, with 0.55 ms screen capture inside a sub-9 ms loop budget.
                </div>
              </SpecBlock>

              <StackLine>
                PyTorch / YOLO / Visual SLAM / MonST3R / OpenCV / ONNX / TensorRT / CVAT / Shared-Memory IPC
              </StackLine>

              <LinksRow>
                <a
                  href="https://github.com/MuhmmadUmerShehzad"
                  target="_blank"
                  rel="noreferrer"
                >
                  Code (GitHub) ↗
                </a>
                <span className="separator">/</span>
                <a href="#about">
                  Technical Abstract ↓
                </a>
              </LinksRow>
            </Col>

            <Col lg={5}>
              <ImageContainer>
                <img
                  src="/work/autonomous-combat-agent/architecture.svg"
                  alt="Vision-Based Autonomous Combat Agent Architecture"
                  loading="lazy"
                />
              </ImageContainer>
            </Col>
          </Row>
        </CaseStudyRow>

        {/* 02: GREENAI PRODUCTION REBUILD (INTERNSHIP SECOND) */}
        <CaseStudyRow>
          <Row className="align-items-center">
            <Col lg={7} className="mb-4 mb-lg-0">
              <IndexLabel>02 // INDUSTRY PRODUCTION · NASTP (JUN–AUG 2026)</IndexLabel>
              <CaseTitle>
                GreenAI Platform Rebuild
              </CaseTitle>
              <CaseSummary>
                End-to-end redesign and rebuild of GreenAI&apos;s public production platform (greenai.org.pk),
                migrating static legacy pages into a database-driven microservices architecture.
              </CaseSummary>

              <SpecBlock>
                <div className="line">
                  <strong>Problem:</strong> The legacy static frontend prevented dynamic content updates and blocked backend API integrations with internal NASTP divisions.
                </div>
                <div className="line">
                  <strong>Built:</strong> Extended Next.js/React frontend with TypeScript, Tailwind CSS, and GSAP; built an ASP.NET Core Web API from scratch with structured DTOs; architected a 4-container Docker Compose deployment (Frontend, Backend, SQL Server, Cloudflare Tunnel).
                </div>
                <div className="line">
                  <strong>Outcome:</strong> Zero open inbound firewall ports via an outbound-only Cloudflare Tunnel over Anycast DNS; sub-second page loads; selected as platform lead developer for the official technical planning visit to Sines NUST.
                </div>
              </SpecBlock>

              <StackLine>
                ASP.NET Core / Next.js / TypeScript / Docker Compose / Cloudflare Tunnel / SQL Server
              </StackLine>

              <LinksRow>
                <a
                  href="https://greenai.org.pk"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Platform (greenai.org.pk) ↗
                </a>
                <span className="separator">/</span>
                <a
                  href="https://github.com/MuhmmadUmerShehzad"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>
              </LinksRow>
            </Col>

            <Col lg={5}>
              <ImageContainer>
                <img
                  src="/work/greenai-platform/architecture.svg"
                  alt="GreenAI Platform Docker Architecture"
                  loading="lazy"
                />
              </ImageContainer>
            </Col>
          </Row>
        </CaseStudyRow>

        {/* 03: KNOWLEDGE-ENHANCED INDUSTRIAL QA WITH LLMS (RESEARCH THIRD) */}
        <CaseStudyRow>
          <Row className="align-items-center">
            <Col lg={7} className="mb-4 mb-lg-0">
              <IndexLabel>03 // FACULTY-SUPERVISED RESEARCH · PIEAS (ONGOING)</IndexLabel>
              <CaseTitle>
                Knowledge-Enhanced Industrial QA with LLMs
              </CaseTitle>
              <CaseSummary>
                Reproduction and multilingual extension of a published knowledge-enhanced industrial
                question-answering pipeline using BERT query classification, retrieval-augmented
                generation (RAG), and Explainable AI (XAI).
              </CaseSummary>

              <SpecBlock>
                <div className="line">
                  <strong>Problem:</strong> Domain-specific industrial QA requires accurate query routing and grounded retrieval, while existing pipelines (built for Chinese datasets) lack multilingual support and explainability across English and Urdu.
                </div>
                <div className="line">
                  <strong>Built:</strong> Reproduced the Elsevier Engineering (2025) pipeline—a BERT query classifier reaching 96.59% F1 feeding RAG over a domain knowledge base—and extended it with Explainable AI (XAI) analysis, English and Urdu multilingual support, and a larger knowledge base.
                </div>
                <div className="line">
                  <strong>Outcome:</strong> Verified RAG improvements in ROUGE-L across both evaluated LLMs in reproduction; actively evaluating cross-lingual generalization and explainability beyond the original setting.
                </div>
              </SpecBlock>

              <StackLine>
                Python / BERT / RAG / LLMs / PyTorch / Hugging Face / Explainable AI (XAI)
              </StackLine>

              <LinksRow>
                <a
                  href="https://github.com/MuhmmadUmerShehzad"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub Repository ↗
                </a>
                <span className="separator">/</span>
                <a href="#about">
                  Research Notes ↓
                </a>
              </LinksRow>
            </Col>

            <Col lg={5}>
              <ImageContainer>
                <img
                  src="/work/multilingual-rag/architecture.svg"
                  alt="Multilingual RAG and NLP Research Architecture"
                  loading="lazy"
                />
              </ImageContainer>
            </Col>
          </Row>
        </CaseStudyRow>

        {/* MORE WORK INDEX TABLE */}
        <div style={{ marginTop: "70px" }}>
          <h4
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "13px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
              marginBottom: "16px",
            }}
          >
            More Work Index
          </h4>

          <TableHeader>
            <ColYear>YEAR</ColYear>
            <ColProject>PROJECT</ColProject>
            <ColStack>STACK</ColStack>
            <ColLink>LINK</ColLink>
          </TableHeader>

          {moreWorkIndex.map((item) => (
            <TableRow key={item.name}>
              <ColYear>{item.year}</ColYear>
              <ColProject className="project-name">{item.name}</ColProject>
              <ColStack>{item.stack}</ColStack>
              <ColLink className="project-link">
                <a href={item.link} target="_blank" rel="noreferrer">
                  Code ↗
                </a>
              </ColLink>
            </TableRow>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default Projects;
