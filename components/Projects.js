import styled from "styled-components";

const ProjectsSection = styled.section`
  max-width: 900px;
  margin: 60px auto;
  padding: 0 20px;
`;

const ProjectsTitle = styled.h3`
  font-size: 2rem;
  text-align: center;
  margin-bottom: 30px;
  background: linear-gradient(90deg, var(--accent1), var(--accent2));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`;

const ProjectGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(250px,1fr));
  gap: 20px;
`;

const ProjectCard = styled.div`
  background: var(--card);
  border-radius: 14px;
  border: 1px solid rgba(255,255,255,0.06);
  padding: 26px;
  text-align: left;
  transition: transform .2s, box-shadow .2s, border-color .2s;
  box-shadow: 0 10px 30px rgba(0,0,0,0.25);
  &:hover { transform: translateY(-8px) scale(1.02); border-color: rgba(255,255,255,0.14); }
`;

const ProjectTitle = styled.h4`
  font-size: 1.2rem;
  font-weight: bold;
  margin-bottom: 10px;
`;

const ProjectDesc = styled.p`
  color: var(--muted);
  font-size: 1rem;
`;

const Tech = styled.div`
  margin-top: 10px;
  font-size: 0.95rem;
  color: var(--muted);
`;

const FeatureList = styled.ul`
  margin: 10px 0 0 0;
  padding-left: 18px;
  color: var(--muted);
`;

const Feature = styled.li`
  margin: 6px 0;
`;

const LinkRow = styled.div`
  margin-top: 12px;
  display: flex;
  gap: 10px;
`;

const LinkButton = styled.a`
  display: inline-block;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.12);
  background: rgba(255,255,255,0.04);
  color: var(--text);
  font-size: 0.9rem;
  transition: background .2s, border-color .2s;
  &:hover { background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.2); }
`;

export default function Projects() {
  return (
    <ProjectsSection id="projects">
      <ProjectsTitle>Projects</ProjectsTitle>
      <ProjectGrid>
        <ProjectCard>
          <ProjectTitle>Personal Portfolio (AI-assisted)</ProjectTitle>
          <ProjectDesc>
            Developed and hosted this personal portfolio using AI assistance. Built with HTML, CSS, JavaScript, and Node.js; connected to MongoDB/SQLite; integrated Nodemailer for automated responses.
          </ProjectDesc>
          <Tech>🔹 Tech Used: HTML, CSS, JavaScript, Node.js, MongoDB, SQLite, Nodemailer, Render, Netlify</Tech>
          <LinkRow>
            <LinkButton href="https://github.com/shilzz/portfolionew" target="_blank" rel="noreferrer">🐙 GitHub Repo</LinkButton>
          </LinkRow>
        </ProjectCard>

        <ProjectCard>
          <ProjectTitle>Power Platform Business Process Automation</ProjectTitle>
          <ProjectDesc>
            Apps, flows, and dashboards to streamline processes across the org.
          </ProjectDesc>
          <FeatureList>
            <Feature>Security Entry System: PowerApps + SharePoint lists for visitor/employee logging.</Feature>
            <Feature>Inventory Management: Power Automate flows + Power BI dashboards.</Feature>
            <Feature>Policy Approval System: SharePoint + Power Automate workflows.</Feature>
          </FeatureList>
          <Tech>Tech: PowerApps, Power Automate, Power BI, SharePoint Lists, Microsoft 365</Tech>
          <Tech>Impact: Efficiency up, manual entry down, transparency improved, actionable insights.</Tech>
          <Tech>Skills: Low-code apps, automation, data viz, SharePoint integration</Tech>
        </ProjectCard>

        <ProjectCard>
          <ProjectTitle>AI Caption Generator (Zapier + Cohere)</ProjectTitle>
          <ProjectDesc>
            Automation that generates social media captions from product details/blog titles via Cohere API.
          </ProjectDesc>
          <Tech>🔹 Tech Used: Zapier, Cohere API, Google Sheets, Power Automate</Tech>
          <Tech>🔹 Skills Applied: API integration, no-code automation, prompt engineering, digital marketing</Tech>
        </ProjectCard>

        <ProjectCard>
          <ProjectTitle>SEO‑Optimized Landing Page</ProjectTitle>
          <ProjectDesc>
            Responsive landing page with SEO best practices and a booking form ready for automation.
          </ProjectDesc>
          <FeatureList>
            <Feature>Responsive, fast, clean UI; SEO structure (meta, keywords, alt, URLs).</Feature>
            <Feature>Hosted on Netlify; lightweight and user-friendly.</Feature>
          </FeatureList>
          <Tech>Tech: HTML, CSS, JavaScript, Netlify, SEO techniques</Tech>
          <Tech>Impact: Professional web presence, search visibility, lead-gen ready.</Tech>
          <LinkRow>
            <LinkButton href="https://ooaops.netlify.app" target="_blank" rel="noreferrer">🔗 Live Demo</LinkButton>
            <LinkButton href="https://github.com/shilzz/OOA" target="_blank" rel="noreferrer">🐙 GitHub Repo</LinkButton>
          </LinkRow>
        </ProjectCard>

        <ProjectCard>
          <ProjectTitle>Business Analytics Dashboard</ProjectTitle>
          <ProjectDesc>
            Interactive Looker Studio dashboard with mock datasets to simulate business KPIs and insights.
          </ProjectDesc>
          <FeatureList>
            <Feature>Clean, interactive visuals for quick insights.</Feature>
            <Feature>Tracks sales trends, customer insights, and performance KPIs.</Feature>
            <Feature>Designed to be easily expandable to live sources.</Feature>
          </FeatureList>
          <Tech>Tech: Google Looker Studio, Google Sheets</Tech>
          <LinkRow>
            <LinkButton href="https://lookerstudio.google.com/reporting/c71aead5-7d56-4860-a5f6-2998e7064b62" target="_blank" rel="noreferrer">🔗 View Dashboard</LinkButton>
          </LinkRow>
        </ProjectCard>

        <ProjectCard>
          <ProjectTitle>Instagram Content for Mock Organization (OOA Ops)</ProjectTitle>
          <ProjectDesc>
            Created an Instagram presence for a mock company specializing in automation and AI services. Developed post ideas, captions, and visual direction to communicate offerings and educate audiences—demonstrating content strategy and creation skills.
          </ProjectDesc>
          <FeatureList>
            <Feature>Focus: automation, AI services, and practical business use-cases.</Feature>
            <Feature>Consistent visual identity and informative, engaging captions.</Feature>
          </FeatureList>
          <Tech>Skills: Content strategy, copywriting, design direction, social media planning</Tech>
          <LinkRow>
            <LinkButton href="https://instagram.com/ooa.ops/" target="_blank" rel="noreferrer">📸 Instagram Profile</LinkButton>
          </LinkRow>
        </ProjectCard>
      </ProjectGrid>
    </ProjectsSection>
  );
}