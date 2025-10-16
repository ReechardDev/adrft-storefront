"use client";

import Section from "@/components/Section";
import { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit() {
    // TODO: wire up a real handler or route (e.g., /api/contact)
    alert("Form submitted (placeholder). Replace with your API route.");
  }

  return (
    <Section title="Contact">
      <form
        className="grid gap-3 max-w-lg"
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <input
          className="border rounded-xl px-3 h-11"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="border rounded-xl px-3 h-11"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <textarea
          className="border rounded-xl px-3 py-2"
          placeholder="Message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button className="btn btn-primary w-full" type="submit">
          Send
        </button>
      </form>
    </Section>
  );
}
