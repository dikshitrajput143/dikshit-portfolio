"use client"

import { useState } from "react"
import { Camera, Mail, Phone, X, ArrowUpRight } from "lucide-react"

type WorkItem = { title: string; category: string; image: string }

// Replace image paths below with your own files inside the public/images folder.
const editingWork: WorkItem[] = [
  { title: "Photo Edit 01", category: "Image Editing", image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85" },
  { title: "Photo Edit 02", category: "Image Editing", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85" },
  { title: "Photo Edit 03", category: "Image Editing", image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=85" },
]

const photographyWork: WorkItem[] = [
  { title: "", category: "Photography", image: "/images/n1.jpeg" },
  { title: "", category: "Photography", image: "/images/n6.jpeg" },
  { title: "", category: "Photography", image: "/images/n3.jpeg" },
  { title: "", category: "Photography", image: "/images/n2.jpeg" },
  { title: "", category: "Photography", image: "/images/n7.jpeg" },
  { title: "", category: "Photography", image: "/images/n4.jpeg" },
]

function Gallery({ title, items, onSelect }: { title: string; items: WorkItem[]; onSelect: (item: WorkItem) => void }) {
  return (
    <section className="section" id={title === "Image Editing" ? "editing" : "photography"}>
      <div className="section-title">
        <p className="eyebrow">MY WORK</p>
        <h2>{title}</h2>
      </div>
      <div className="gallery-grid">
        {items.map((item) => (
          <button className="work-card" key={item.title} onClick={() => onSelect(item)} type="button" aria-label={`View ${item.title}`}>
            <img src={item.image} alt={item.title} loading="lazy" />
            <span className="work-card-label">{item.title}<ArrowUpRight size={18} aria-hidden="true" /></span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default function Portfolio() {
  const [selectedImage, setSelectedImage] = useState<WorkItem | null>(null)

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#home"><Camera size={21} aria-hidden="true" /> <span>Dikshit Rajput</span></a>
        <nav aria-label="Main navigation">
          <a href="#editing">Image Editing</a>
          <a href="#photography">Photography</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">PHOTOGRAPHY &amp; EDITING</p>
          <h1>Hi, I&apos;m <span>Dikshit Rajput.</span></h1>
          <p className="hero-intro">I enjoy capturing moments and turning photos into something special through thoughtful editing and creative photography.</p>
          <div className="hero-buttons">
            <a className="button button-dark" href="#editing">View My Work <ArrowUpRight size={17} /></a>
            <a className="button button-light" href="#contact">Contact Me</a>
          </div>
        </div>
        <div className="hero-image-wrap">
          <img className="hero-image" src="/images/dikshit.jpeg" alt="Creative photography and editing visual" />
          <img className="hero-image" src="/images/dikshit.jpeg" alt="Creative photography and editing visual" />
        </div>
      </section>

      <Gallery title="Image Editing" items={editingWork} onSelect={setSelectedImage} />
      <Gallery title="Photography" items={photographyWork} onSelect={setSelectedImage} />

      <section className="about section" id="about">
        <div className="section-title">
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h2>Creativity in every frame.</h2>
        </div>
        <p className="about-text">I&apos;m passionate about photography and image editing. I like exploring colors, improving photos, and capturing everyday moments from a creative perspective. I&apos;m always learning and working to improve my skills.</p>
      </section>

      <section className="contact section" id="contact">
        <p className="eyebrow">LET&apos;S CONNECT</p>
        <h2>Have a project in mind?</h2>
        <p className="contact-copy">Feel free to contact me for photography, image editing, or collaboration.</p>
        <div className="contact-links">
          <a className="contact-link" href="tel:+917456999224"><Phone size={19} /> <span>+91 7456999224</span></a>
          <a className="contact-link" href="mailto:dikshitr143@gmail.com"><Mail size={19} /> <span>dikshitr143@gmail.com</span></a>
        </div>
      </section>

      <footer className="footer">
        <a className="brand" href="#home"><Camera size={19} aria-hidden="true" /> <span>Dikshit Rajput</span></a>
        <p>Photography &amp; Editing</p>
        <span>© {new Date().getFullYear()} Dikshit Rajput</span>
      </footer>

      {selectedImage && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={selectedImage.title} onClick={() => setSelectedImage(null)}>
          <button className="lightbox-close" type="button" aria-label="Close image" onClick={() => setSelectedImage(null)}><X size={25} /></button>
          <img src={selectedImage.image} alt={selectedImage.title} onClick={(event) => event.stopPropagation()} />
          <p>{selectedImage.title}</p>
        </div>
      )}
    </main>
  )
}
