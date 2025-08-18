import styled from "styled-components";

const Section = styled.section`
  max-width: 1000px;
  margin: 30px auto 0;
  padding: 0 24px;
`;

const Title = styled.h3`
  font-size: 2rem;
  margin: 8px 0 18px;
  background: linear-gradient(90deg, var(--accent2), var(--accent3));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`;

const Timeline = styled.div`
  border-left: 2px solid rgba(255,255,255,0.08);
  margin-left: 10px;
`;

const Item = styled.div`
  position: relative;
  padding: 14px 0 14px 18px;
`;

const Dot = styled.span`
  position: absolute;
  left: -7px;
  top: 20px;
  width: 10px;
  height: 10px;
  background: linear-gradient(90deg, var(--accent1), var(--accent2));
  border-radius: 50%;
`;

const Role = styled.div`
  font-weight: 700;
`;

const Meta = styled.div`
  color: var(--muted);
  font-size: 0.95rem;
`;

const List = styled.ul`
  margin: 8px 0 0 0;
  padding-left: 18px;
  color: var(--muted);
`;

const Li = styled.li`
  margin: 6px 0;
`;

export default function Experience() {
  return (
    <Section>
      <Title>Experience</Title>
      <Timeline>
        <Item>
          <Dot />
          <Role>2019 – 2021 | Academic Foundation</Role>
          <Meta>Completed Master of Computer Applications.</Meta>
          <List>
            <Li>Built a strong base in computer science, programming basics, and software applications.</Li>
          </List>
        </Item>

        <Item>
          <Dot />
          <Role>💼 2016 – 2019 | Early IT & Support Roles</Role>
          <Meta>Administrative and IT support</Meta>
          <List>
            <Li>Gained practical exposure to enterprise systems, reporting, and troubleshooting.</Li>
            <Li>Built adaptability and communication skills in professional settings.</Li>
          </List>
        </Item>

        <Item>
          <Dot />
          <Role>🖥️ Jan – May 2022 | Freelance Digital Marketing</Role>
          <Meta>SEO, content creation, and WordPress site management</Meta>
          <List>
            <Li>Optimized websites for visibility and managed content workflows.</Li>
            <Li>Gained first-hand experience in online branding, traffic growth, and client-oriented work.</Li>
          </List>
        </Item>

        <Item>
          <Dot />
          <Role>⚡ 2022 – 2024 | Tech Support Role</Role>
          <Meta>Automation and analytics</Meta>
          <List>
            <Li>Completed Microsoft PowerUp challenge and Power Platform challenge.</Li>
            <Li>Built automation workflows with Power Automate (emails, SharePoint lists).</Li>
            <Li>Created guided dashboards in Power BI; worked with Excel/Google Sheets for data analysis.</Li>
            <Li>Developed strong problem-solving in data handling and process automation.</Li>
          </List>
        </Item>

        <Item>
          <Dot />
          <Role>🚀 2024 – 2025 | Transition to AI & Digital Skills</Role>
          <Meta>AI tools, automation, and digital projects</Meta>
          <List>
            <Li>Explored and built with AI tools.</Li>
            <Li>Designed AI + automation workflows (Zapier, Make, Cohere API with Zapier, Power Automate).</Li>
            <Li>Applied digital marketing skills in affiliate projects (SEO, Google Ads, Canva content, Instagram marketing).</Li>
            <Li>Built and hosted a portfolio site (HTML, CSS, JavaScript, Node.js, MongoDB, SQLite, Render, Netlify).</Li>
            <Li>Developed dashboards in Looker Studio connected to Neon.tech (Postgres).</Li>
          </List>
        </Item>

        <Item>
          <Dot />
          <Role>🌐 2025 | Current Focus in Bahrain</Role>
          <Meta>AI automation freelancing and end-to-end builds</Meta>
          <List>
            <Li>Exploring AI automation freelancing opportunities.</Li>
            <Li>Building end-to-end projects combining AI, automation, dashboards, and digital marketing.</Li>
            <Li>Actively showcasing work to transition into a strong IT & AI-driven career path.</Li>
          </List>
        </Item>
      </Timeline>
    </Section>
  );
}
