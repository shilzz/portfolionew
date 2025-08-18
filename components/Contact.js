import styled from "styled-components";
import { useState } from "react";

const ContactSection = styled.section`
  max-width: 600px;
  margin: 60px auto 80px;
  padding: 0 20px;
  text-align: center;
  scroll-margin-top: 90px;
`;

const ContactTitle = styled.h3`
  font-size: 2rem;
  margin-bottom: 10px;
  background: linear-gradient(90deg, var(--accent1), var(--accent2));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`;

const ContactText = styled.p`
  font-size: 1.05rem;
  color: var(--muted);
  margin-bottom: 20px;
`;

const Form = styled.form`
  display: grid;
  gap: 12px;
  margin-top: 16px;
`;

const Input = styled.input`
  background: var(--bg-elev);
  color: var(--text);
  border: 1px solid rgba(255,255,255,0.08);
  padding: 12px 14px;
  border-radius: 10px;
`;

const TextArea = styled.textarea`
  background: var(--bg-elev);
  color: var(--text);
  border: 1px solid rgba(255,255,255,0.08);
  padding: 12px 14px;
  border-radius: 10px;
  min-height: 120px;
`;

const Button = styled.button`
  background: linear-gradient(90deg, var(--accent2), var(--accent1));
  color: white;
  padding: 12px 18px;
  border-radius: 10px;
  font-weight: 700;
  border: none;
  cursor: pointer;
`;

const Feedback = styled.div`
  font-size: 0.95rem;
  color: var(--muted);
  min-height: 22px;
  margin-top: 6px;
`;

export default function Contact() {
  const [state, setState] = useState({ loading: false, ok: false, error: "" });
  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      description: form.description.value.trim(),
    };
    if (!data.name || !data.email || !data.description) {
      setState({ loading: false, ok: false, error: "Please fill all fields." });
      return;
    }
    try {
      setState({ loading: true, ok: false, error: "" });
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error('Failed to send');
      setState({ loading: false, ok: true, error: "" });
      form.reset();
    } catch (err) {
      setState({ loading: false, ok: false, error: 'Something went wrong. Please try again.' });
    }
  }
  return (
    <ContactSection id="contact">
      <ContactTitle>Get in touch</ContactTitle>
      <ContactText>
        Have an idea or an opportunity? Let’s talk.
      </ContactText>
      <Form onSubmit={onSubmit}>
        <Input name="name" placeholder="Your name" />
        <Input name="email" type="email" placeholder="Your email" />
        <TextArea name="description" placeholder="How can I help?" />
        <Button type="submit" disabled={state.loading}>{state.loading ? 'Sending…' : 'Send message'}</Button>
      </Form>
      <Feedback>
        {state.ok ? 'Thanks! I\'ll get back to you soon.' : state.error}
      </Feedback>
    </ContactSection>
  );
}