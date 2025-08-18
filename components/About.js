import styled, { keyframes } from "styled-components";

const floatUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0%, 100% { transform: translate(-50%, -50%) scale(1); filter: blur(40px); }
  50% { transform: translate(-50%, -50%) scale(1.08); filter: blur(52px); }
`;

const AboutSection = styled.section`
  max-width: 1000px;
  margin: 60px auto 20px;
  padding: 40px 24px;
  text-align: center;
  position: relative;
`;

const AboutTitle = styled.h3`
  font-size: 2.2rem;
  margin-bottom: 14px;
  display: inline-block;
  background: linear-gradient(90deg, var(--accent1), var(--accent2));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`;

const AboutText = styled.p`
  font-size: 1.1rem;
  color: var(--muted);
  max-width: 800px;
  margin: 0 auto;
  animation: ${floatUp} .6s ease both;
`;

const Glow = styled.div`
  position: absolute;
  left: 50%;
  top: 10%;
  width: 320px;
  height: 320px;
  background: radial-gradient(circle at 30% 30%, rgba(139,92,246,0.35), rgba(6,182,212,0.25));
  opacity: 0.6;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  filter: blur(46px);
  pointer-events: none;
  animation: ${pulse} 6s ease-in-out infinite;
`;

export default function About() {
  return (
    <AboutSection>
      <Glow />
      <AboutTitle>Who am I?</AboutTitle>
      <AboutText>
        I'm a curious explorer in the world of technology, currently based in Bahrain. With a
        background in computer applications and a growing passion for AI, automation, and digital
        solutions, I love turning ideas into practical projects that make an impact.
      </AboutText>
      <AboutText>
        I'm not here to claim I know it all—rather, I thrive on learning, experimenting, and applying
        new tools to solve real problems. From building dashboards and automating workflows to creating
        content and experimenting with AI-driven projects, I enjoy connecting creativity with technology.
      </AboutText>
      <AboutText>
        At heart, I'm someone who believes in progress through practice—always eager to dive into new
        challenges, adapt quickly, and make things work.
      </AboutText>
    </AboutSection>
  );
}