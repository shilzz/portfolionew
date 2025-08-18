import styled from "styled-components";
import Link from "next/link";

const HeaderSection = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(11, 15, 22, 0.7);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255,255,255,0.06);
`;

const Bar = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 18px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Name = styled.a`
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: 0.4px;
  background: linear-gradient(90deg, var(--accent2), var(--accent1));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`;

const Nav = styled.nav`
  display: flex;
  gap: 14px;
`;

const Tab = styled.a`
  padding: 10px 14px;
  border-radius: 10px;
  color: var(--text);
  font-weight: 600;
  font-size: 0.95rem;
  transition: background .2s, transform .2s;
  background: transparent;
  border: 1px solid rgba(255,255,255,0.06);
  &:hover { background: rgba(255,255,255,0.06); transform: translateY(-1px); }
`;

export default function Header() {
  return (
    <HeaderSection>
      <Bar>
        <Link href="/" passHref legacyBehavior>
          <Name>TechWanderer</Name>
        </Link>
        <Nav>
          <Link href="/" passHref legacyBehavior><Tab>Home</Tab></Link>
          <Link href="#projects" passHref legacyBehavior><Tab>Projects</Tab></Link>
          <Link href="#contact" passHref legacyBehavior><Tab>Get in touch</Tab></Link>
        </Nav>
      </Bar>
    </HeaderSection>
  );
}