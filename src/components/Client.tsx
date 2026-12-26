"use client";
import dynamic from "next/dynamic";
import { motion, MotionConfig, useScroll } from "framer-motion";
import { Menu, SunMoon } from "lucide-react";
import { FormEvent, ReactNode, useEffect, useState } from "react";

export const LazyScene = dynamic(() => import("./Scene"), { ssr: false, loading: () => <div className="scene" /> });

export function Reveal({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user"><motion.div initial={{ y: 20 }} whileInView={{ y: 0 }} viewport={{ once: true }}>{children}</motion.div></MotionConfig>;
}

export function Navbar({ items }: { items: string[] }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    const o = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("section[id]").forEach((s) => o.observe(s));
    return () => o.disconnect();
  }, []);
  const toggle = () => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === "light" ? "dark" : "light"; };
  return (
    <header className="nav">
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      <a href="#home"><strong>Abhishek Kumar</strong></a>
      <nav className={open ? "open" : ""} aria-label="Main">
        {items.map((i) => <a key={i} href={`#${i.toLowerCase()}`} aria-current={active === i.toLowerCase() ? "true" : undefined} onClick={() => setOpen(false)}>{i}</a>)}
      </nav>
      <button onClick={toggle} aria-label="Switch theme"><SunMoon size={20} /></button>
      <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}><Menu size={20} /></button>
    </header>
  );
}

export function ContactForm({ id }: { id: string }) {
  const [status, setStatus] = useState<"" | "sending" | "ok" | "error">("");
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const r = await fetch(`https://formspree.io/f/${id}`, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error();
      form.reset(); setStatus("ok");
    } catch { setStatus("error"); }
  }
  return (
    <form onSubmit={send}>
      <label>Name<input name="name" required /></label>
      <label>Email<input name="email" type="email" required /></label>
      <label>Message<textarea name="message" rows={5} minLength={10} required /></label>
      <input name="_gotcha" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
      <p role="status">{status === "ok" ? "Message sent." : status === "error" ? "Message not sent. Please try again or email me." : ""}</p>
    </form>
  );
}
