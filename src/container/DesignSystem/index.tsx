import React from "react";
import styled from "styled-components";
import { Container, Row, Col } from "react-bootstrap";

const Page = styled.div`
  background-color: var(--bg-canvas);
  color: var(--text-primary);
  min-height: 100vh;
  padding: 60px 0 120px 0;
  font-family: var(--font-body);
`;

const SectionHeader = styled.div`
  margin-bottom: 50px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--rule-hairline);
`;

const Eyebrow = styled.div`
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.14em;
  color: var(--accent);
  text-transform: uppercase;
  margin-bottom: 12px;
`;

const Title = styled.h1`
  font-family: var(--font-display);
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  font-weight: 400;
  line-height: 1.08;
  letter-spacing: -0.025em;
  color: var(--text-primary);
  margin-bottom: 16px;
`;

const Subtitle = styled.p`
  font-family: var(--font-body);
  font-size: 16px;
  color: var(--text-muted);
  max-width: 780px;
  line-height: 1.6;
  margin-bottom: 24px;
`;

const SpecimenGroup = styled.div`
  margin-bottom: 70px;
`;

const GroupTitle = styled.h2`
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 12px;

  &::after {
    content: "";
    flex-grow: 1;
    height: 1px;
    background: var(--rule-subtle);
  }
`;

// Swatches
const SwatchCard = styled.div`
  border: 1px solid var(--rule-hairline);
  border-radius: var(--radius-subtle);
  background: var(--bg-surface);
  overflow: hidden;
  margin-bottom: 20px;
`;

const SwatchColor = styled.div<{ bg: string }>`
  height: 64px;
  background-color: ${(props) => props.bg};
  border-bottom: 1px solid var(--rule-hairline);
`;

const SwatchMeta = styled.div`
  padding: 12px 14px;
  font-family: var(--font-mono);
  font-size: 12px;

  .name {
    color: var(--text-primary);
    font-weight: 500;
    margin-bottom: 4px;
  }
  .value {
    color: var(--text-muted);
    font-size: 11px;
  }
`;

// Typography Specimens
const SpecimenRow = styled.div`
  padding: 24px 0;
  border-bottom: 1px solid var(--rule-subtle);
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const SpecimenLabel = styled.div`
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  color: var(--text-faint);
  text-transform: uppercase;
`;

// Button & Interactive States
const PrimaryBtn = styled.button`
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 500;
  color: var(--bg-canvas);
  background: var(--accent);
  border: 1px solid var(--accent);
  border-radius: var(--radius-subtle);
  padding: 10px 22px;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    background: var(--accent-hover);
    border-color: var(--accent-hover);
  }
`;

const SecondaryBtn = styled.button`
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
  background: transparent;
  border: 1px solid var(--rule-hairline);
  border-radius: var(--radius-subtle);
  padding: 10px 22px;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    border-color: var(--text-primary);
    background: var(--hover-row);
  }
`;

// Sample Project Row (Step 3 Preview)
const ProjectRow = styled.div`
  padding: 40px 0;
  border-top: 1px solid var(--rule-hairline);
  border-bottom: 1px solid var(--rule-hairline);
  transition: background-color 0.2s ease;

  &:hover {
    background-color: var(--hover-row);
  }
`;

const ProjectIndex = styled.div`
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.08em;
  color: var(--accent);
  margin-bottom: 10px;
`;

const ProjectTitle = styled.h3`
  font-family: var(--font-display);
  font-size: clamp(2rem, 3.5vw, 3rem);
  font-weight: 400;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  margin-bottom: 14px;
`;

const ProjectSummary = styled.p`
  font-family: var(--font-body);
  font-size: 16px;
  color: var(--text-muted);
  line-height: 1.6;
  margin-bottom: 24px;
`;

const SpecBlock = styled.div`
  font-family: var(--font-body);
  font-size: 14px;
  line-height: 1.65;
  margin-bottom: 24px;
  padding-left: 16px;
  border-left: 2px solid var(--rule-hairline);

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

const TechStackMono = styled.div`
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.04em;
  color: var(--text-muted);
  margin-bottom: 20px;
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
      background: var(--rule-hairline);
      transition: background 0.15s ease;
    }

    &:hover {
      color: var(--accent);
      &::after {
        background: var(--accent);
      }
    }
  }
`;

const SchematicContainer = styled.div`
  border: 1px solid var(--rule-hairline);
  background: var(--bg-surface);
  border-radius: var(--radius-subtle);
  padding: 24px;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-muted);
  position: relative;
`;

const SchematicStep = styled.div<{ active?: boolean }>`
  border: 1px solid ${(props) => (props.active ? "var(--accent)" : "var(--rule-hairline)")};
  background: ${(props) => (props.active ? "rgba(245, 88, 0, 0.08)" : "var(--bg-canvas)")};
  color: ${(props) => (props.active ? "var(--text-primary)" : "var(--text-muted)")};
  border-radius: var(--radius-subtle);
  padding: 10px 14px;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const SpacingBar = styled.div<{ width: number }>`
  height: 14px;
  width: ${(props) => props.width}px;
  background: var(--accent);
  opacity: 0.8;
  border-radius: var(--radius-none);
  display: inline-block;
  margin-right: 12px;
`;

interface Props {
  onBackToSite?: () => void;
}

const DesignSystem: React.FC<Props> = (props: Props) => {
  const { onBackToSite } = props;
  return (
    <Page>
      <Container>
        {/* Back Link */}
        <div style={{ marginBottom: "24px" }}>
          <a
            href="/"
            onClick={(e) => {
              if (onBackToSite) {
                e.preventDefault();
                onBackToSite();
              }
            }}
            className="editorial-link font-mono"
            style={{ fontSize: "13px" }}
          >
            ← Return to Portfolio
          </a>
        </div>

        {/* Section Header */}
        <SectionHeader>
          <Eyebrow>[ DESIGN SYSTEM SPECIFICATION · PROMPT 1 ]</Eyebrow>
          <Title>Editorial & Technical Field Notes</Title>
          <Subtitle>
            A cohesive design language designed for rapid skim evaluation (~60 seconds).
            Warm near-black canvas with warm off-white typography, single precision-orange accent,
            high-contrast Instrument Serif display, Geist grotesque body, JetBrains Mono metadata,
            and 1px hairline rules with strictly 0–2px radii.
          </Subtitle>
        </SectionHeader>

        {/* 1. COLOUR SWATCHES */}
        <SpecimenGroup>
          <GroupTitle>01 // Colour Tokens</GroupTitle>
          <Row>
            <Col lg={2} sm={4} xs={6}>
              <SwatchCard>
                <SwatchColor bg="#141312" />
                <SwatchMeta>
                  <div className="name">Canvas</div>
                  <div className="value">#141312</div>
                  <div className="value">--bg-canvas</div>
                </SwatchMeta>
              </SwatchCard>
            </Col>
            <Col lg={2} sm={4} xs={6}>
              <SwatchCard>
                <SwatchColor bg="#191816" />
                <SwatchMeta>
                  <div className="name">Surface</div>
                  <div className="value">#191816</div>
                  <div className="value">--bg-surface</div>
                </SwatchMeta>
              </SwatchCard>
            </Col>
            <Col lg={2} sm={4} xs={6}>
              <SwatchCard>
                <SwatchColor bg="#EDE8DF" />
                <SwatchMeta>
                  <div className="name" style={{ color: "#141312" }}>Text Primary</div>
                  <div className="value">#EDE8DF</div>
                  <div className="value">--text-primary</div>
                </SwatchMeta>
              </SwatchCard>
            </Col>
            <Col lg={2} sm={4} xs={6}>
              <SwatchCard>
                <SwatchColor bg="#9E978E" />
                <SwatchMeta>
                  <div className="name">Text Muted</div>
                  <div className="value">#9E978E</div>
                  <div className="value">--text-muted</div>
                </SwatchMeta>
              </SwatchCard>
            </Col>
            <Col lg={2} sm={4} xs={6}>
              <SwatchCard>
                <SwatchColor bg="#F55800" />
                <SwatchMeta>
                  <div className="name">Accent (Only)</div>
                  <div className="value">#F55800</div>
                  <div className="value">--accent</div>
                </SwatchMeta>
              </SwatchCard>
            </Col>
            <Col lg={2} sm={4} xs={6}>
              <SwatchCard>
                <SwatchColor bg="rgba(237, 232, 223, 0.15)" />
                <SwatchMeta>
                  <div className="name">Hairline Rule</div>
                  <div className="value">1px solid</div>
                  <div className="value">--rule-hairline</div>
                </SwatchMeta>
              </SwatchCard>
            </Col>
          </Row>
        </SpecimenGroup>

        {/* 2. FLUID TYPOGRAPHY SCALE */}
        <SpecimenGroup>
          <GroupTitle>02 // Fluid Typographic Scale</GroupTitle>

          <SpecimenRow>
            <SpecimenLabel>Display Serif — Instrument Serif · clamp(2.875rem, 6.5vw, 5.75rem)</SpecimenLabel>
            <div
              className="font-display"
              style={{ fontSize: "var(--type-display)", lineHeight: 1.05 }}
            >
              I build full-stack systems and applied language models.
            </div>
          </SpecimenRow>

          <SpecimenRow>
            <SpecimenLabel>Display Serif Italic — Instrument Serif Italic</SpecimenLabel>
            <div
              className="font-display"
              style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)", fontStyle: "italic", color: "var(--text-primary)" }}
            >
              Perception, Monocular SLAM & Multilingual Retrieval
            </div>
          </SpecimenRow>

          <SpecimenRow>
            <SpecimenLabel>Section Heading — Instrument Serif · clamp(1.75rem, 3.2vw, 2.5rem)</SpecimenLabel>
            <div
              className="font-display"
              style={{ fontSize: "var(--type-h2)" }}
            >
              Selected Work & Technical Field Notes
            </div>
          </SpecimenRow>

          <SpecimenRow>
            <SpecimenLabel>Body Grotesque — Geist Regular · 16px / 1.65 line-height</SpecimenLabel>
            <div
              className="font-body"
              style={{ fontSize: "var(--type-body)", color: "var(--text-muted)", maxWidth: "800px" }}
            >
              Final-year B.S. Computer and Information Sciences student at PIEAS (CGPA 3.76/4.00, IELTS 8.0).
              Leading perception and monocular visual SLAM modules for autonomous agents in GPS-denied environments
              with no telemetry or pre-built maps. Production full-stack engineering background at NASTP GreenAI.
            </div>
          </SpecimenRow>

          <SpecimenRow>
            <SpecimenLabel>Technical Monospace — JetBrains Mono · 13px / 12px</SpecimenLabel>
            <div
              className="font-mono"
              style={{ fontSize: "var(--type-mono)", color: "var(--accent)" }}
            >
              [01] // FYP · PYTORCH · YOLOv8 · MONST3R · TENSORRT · ONNX · 3,230 ANNOTATED FRAMES
            </div>
          </SpecimenRow>
        </SpecimenGroup>

        {/* 3. INTERACTIVE STATES & BUTTONS */}
        <SpecimenGroup>
          <GroupTitle>03 // Links, Focus Rings & Button States (0-2px Radius, Zero Pills)</GroupTitle>
          <Row className="align-items-center">
            <Col lg={3} sm={6} className="mb-3">
              <PrimaryBtn>Primary Action</PrimaryBtn>
            </Col>
            <Col lg={3} sm={6} className="mb-3">
              <SecondaryBtn>Secondary Ghost</SecondaryBtn>
            </Col>
            <Col lg={3} sm={6} className="mb-3">
              <a href="#test" className="editorial-link font-mono" style={{ fontSize: "14px" }}>
                Editorial Text Link →
              </a>
            </Col>
            <Col lg={3} sm={6} className="mb-3">
              <button
                style={{
                  outline: "2px solid var(--focus-ring)",
                  outlineOffset: "2px",
                  background: "transparent",
                  color: "var(--text-primary)",
                  border: "1px solid var(--rule-hairline)",
                  borderRadius: "2px",
                  padding: "8px 16px",
                  fontFamily: "var(--font-mono)",
                  fontSize: "12px",
                }}
              >
                Focus Ring Active
              </button>
            </Col>
          </Row>
        </SpecimenGroup>

        {/* 4. SAMPLE PROJECT ROW (STEP 3 PREVIEW) */}
        <SpecimenGroup>
          <GroupTitle>04 // Sample Project Row (Prompt 3 Specification Preview)</GroupTitle>
          <ProjectRow>
            <Row className="align-items-center">
              <Col lg={7} className="mb-4 mb-lg-0">
                <ProjectIndex>01 // FINAL YEAR PROJECT (FYP)</ProjectIndex>
                <ProjectTitle>
                  Vision-Based Autonomous Combat Agent
                </ProjectTitle>
                <ProjectSummary>
                  Perception and spatial mapping for vision-only autonomous navigation in GPS-denied environments
                  with zero external telemetry or pre-built maps.
                </ProjectSummary>

                <SpecBlock>
                  <div className="line">
                    <strong>Problem:</strong> GPS-denied combat environments prevent traditional localization, while active LiDAR sensors emit detectable radiation.
                  </div>
                  <div className="line">
                    <strong>Built:</strong> Custom 3,230-frame CVAT dataset, YOLOv8/26 + RF-DETR with ONNX/TensorRT GPU acceleration, and MonST3R visual odometry feeding an egocentric occupancy grid via shared-memory IPC.
                  </div>
                  <div className="line">
                    <strong>Outcome:</strong> Real-time inference latency under TensorRT with calibrated metric scale reconstruction and deterministic inter-process communication for autonomous flight control.
                  </div>
                </SpecBlock>

                <TechStackMono>
                  PyTorch / YOLOv8 / MonST3R / Visual SLAM / TensorRT / ONNX / OpenCV / CVAT
                </TechStackMono>

                <LinksRow>
                  <a href="https://github.com/MuhmmadUmerShehzad" target="_blank" rel="noreferrer">
                    Source Code (GitHub) ↗
                  </a>
                  <a href="#abstract">
                    Technical Abstract ↗
                  </a>
                </LinksRow>
              </Col>

              <Col lg={5}>
                <SchematicContainer>
                  <div style={{ color: "var(--text-primary)", fontWeight: 600, marginBottom: "14px" }}>
                    SYSTEM DATA PIPELINE
                  </div>
                  <SchematicStep>
                    <span>[Input] Sensor Feed (Monocular)</span>
                    <span>30 FPS</span>
                  </SchematicStep>
                  <SchematicStep active>
                    <span>[Perception] YOLOv8/26 + MonST3R</span>
                    <span style={{ color: "var(--accent)" }}>TensorRT FP16</span>
                  </SchematicStep>
                  <SchematicStep>
                    <span>[Odometry] PnP-RANSAC + Scale Calib</span>
                    <span>Sub-20ms</span>
                  </SchematicStep>
                  <SchematicStep active>
                    <span>[Mapping] Egocentric Occupancy Grid</span>
                    <span style={{ color: "var(--accent)" }}>Shared Mem IPC</span>
                  </SchematicStep>
                  <SchematicStep>
                    <span>[Control] Autonomous Flight Vector</span>
                    <span>Zero GPS</span>
                  </SchematicStep>
                </SchematicContainer>
              </Col>
            </Row>
          </ProjectRow>
        </SpecimenGroup>

        {/* 5. 8px SPACING SCALE */}
        <SpecimenGroup>
          <GroupTitle>05 // 8px Spacing Scale</GroupTitle>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--text-muted)" }}>
            <div style={{ marginBottom: "8px" }}><SpacingBar width={8} /> 8px (--space-1) · Micro margins & gaps</div>
            <div style={{ marginBottom: "8px" }}><SpacingBar width={16} /> 16px (--space-2) · Standard padding</div>
            <div style={{ marginBottom: "8px" }}><SpacingBar width={24} /> 24px (--space-3) · Section sub-spacing</div>
            <div style={{ marginBottom: "8px" }}><SpacingBar width={32} /> 32px (--space-4) · Block spacing</div>
            <div style={{ marginBottom: "8px" }}><SpacingBar width={48} /> 48px (--space-6) · Major breaks</div>
            <div style={{ marginBottom: "8px" }}><SpacingBar width={64} /> 64px (--space-8) · Section vertical rhythm</div>
          </div>
        </SpecimenGroup>
      </Container>
    </Page>
  );
};

export default DesignSystem;
