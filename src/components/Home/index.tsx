import React from "react";
import styled from "styled-components";
import { Container } from "react-bootstrap";

const HeroSection = styled.section`
  padding: 100px 0 80px 0;
  background-color: var(--bg-canvas);
  border-bottom: 1px solid var(--rule-hairline);

  @media (max-width: 768px) {
    padding: 60px 0 50px 0;
  }
`;

const HeroContent = styled.div`
  max-width: 980px;
`;

const Headline = styled.h1`
  font-family: var(--font-display);
  font-size: clamp(2.75rem, 7vw, 6rem);
  font-weight: 400;
  line-height: 1.05;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  margin-bottom: 28px;
`;

const Paragraph = styled.p`
  font-family: var(--font-body);
  font-size: 18px;
  color: var(--text-muted);
  line-height: 1.65;
  max-width: 820px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const MetaLine = styled.div`
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.05em;
  color: var(--accent);
  margin-bottom: 36px;
`;

const TextLinksRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.04em;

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

const Home: React.FC = () => {
  return (
    <HeroSection id="home">
      <Container>
        <HeroContent>
          <Headline>
            I build robot perception, visual SLAM, and full-stack AI systems.
          </Headline>

          <Paragraph>
            Final-year B.S. Computer and Information Sciences student at PIEAS (CGPA 3.76/4.00)
            with hands-on experience in robot perception, monocular visual SLAM, real-time
            sensor-to-control pipelines, and LLM/RAG systems. Leading perception and visual SLAM
            for an autonomous agent in simulated GPS-denied 3D environments, extending a published
            industrial QA LLM/RAG pipeline under faculty supervision, and previously rebuilt
            GreenAI&apos;s production platform at NASTP.
          </Paragraph>

          <MetaLine>
            B.S. CIS · PIEAS · CGPA 3.76/4.00 · IELTS 8.0 · Islamabad
          </MetaLine>

          <TextLinksRow>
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
            <a href="mailto:umer.shehzad2004@gmail.com">
              Email ↗
            </a>
            <span className="separator">/</span>
            <a
              href="/Muhammad_Umer_Shehzad_CV.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Résumé (PDF) ↓
            </a>
            <span className="separator">/</span>
            <a
              href="/Muhammad_Umer_Shehzad_CV.docx"
              download="Muhammad_Umer_Shehzad_CV.docx"
            >
              Résumé (DOCX) ↓
            </a>
          </TextLinksRow>
        </HeroContent>
      </Container>
    </HeroSection>
  );
};

export default Home;
