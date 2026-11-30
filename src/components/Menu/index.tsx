import React from "react";
import styled from "styled-components";
import { Container } from "react-bootstrap";

const NavWrapper = styled.header`
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background-color: var(--bg-canvas);
  border-bottom: 1px solid var(--rule-hairline);
  padding: 18px 0;
`;

const NavContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Brand = styled.a`
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-primary);
  text-decoration: none;
  transition: color 0.15s ease;

  &:hover {
    color: var(--accent);
    text-decoration: none;
  }
`;

const NavLinks = styled.nav`
  display: flex;
  align-items: center;
  gap: 28px;

  @media (max-width: 640px) {
    gap: 16px;
  }
`;

const NavLink = styled.a`
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.05em;
  color: var(--text-muted);
  text-decoration: none;
  position: relative;
  transition: color 0.15s ease;

  &::after {
    content: "";
    position: absolute;
    bottom: -3px;
    left: 0;
    width: 0;
    height: 1px;
    background-color: var(--accent);
    transition: width 0.15s ease;
  }

  &:hover {
    color: var(--text-primary);
    text-decoration: none;
  }

  &:hover::after {
    width: 100%;
  }
`;

const Menu: React.FC = () => {
  return (
    <NavWrapper>
      <Container>
        <NavContent>
          <Brand href="#home">
            MUHAMMAD UMER SHEHZAD
          </Brand>

          <NavLinks>
            <NavLink href="#work">Work</NavLink>
            <NavLink href="#experience">Experience</NavLink>
            <NavLink href="#about">About</NavLink>
            <NavLink
              href="/Muhammad_Umer_Shehzad_CV.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Résumé
            </NavLink>
          </NavLinks>
        </NavContent>
      </Container>
    </NavWrapper>
  );
};

export default Menu;
