"use client"

import { useState } from "react"
import {
  Camera,
  Mail,
  Phone,
  X,
  ArrowUpRight,
  Sparkles,
  Aperture,
  Image as ImageIcon
} from "lucide-react"

import {
  FaLinkedin,
  FaFacebook,
  FaInstagram
} from "react-icons/fa"

type WorkItem = {
  title: string
  category: string
  image: string
}

const editingWork: WorkItem[] = [
  {
    title: "Photo Edit 01",
    category: "Image Editing",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "Photo Edit 02",
    category: "Image Editing",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "Photo Edit 03",
    category: "Image Editing",
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=85"
  },
]

const photographyWork: WorkItem[] = [
  { title: "1", category: "", image: "/images/n1.jpeg" },
  { title: "2", category: "", image: "/images/n6.jpeg" },
  { title: "3", category: "", image: "/images/n3.jpeg" },
  { title: "4", category: "", image: "/images/n2.jpeg" },
  { title: "5", category: "", image: "/images/n7.jpeg" },
  { title: "6", category: "", image: "/images/n4.jpeg" },
]

function Gallery({
  title,
  items,
  onSelect
}: {
  title: string
  items: WorkItem[]
  onSelect: (item: WorkItem) => void
}) {
  return (
    <section
      className="section gallery-section"
      id={title === "Image Editing" ? "editing" : "photography"}
    >
      <div className="section-title">
        <p className="eyebrow"><Aperture size={15} /> MY CREATIVE WORK</p>
        <h2>{title}<span className="title-dot">.</span></h2>
      </div>

      <div className="gallery-grid">
        {items.map((item) => (
          <button
            className="work-card"
            key={item.image}
            onClick={() => onSelect(item)}
            type="button"
            aria-label={`View ${item.title}`}
          >
            <div className="work-image-wrap">
              <img src={item.image} alt={item.title} loading="lazy" />
              <span className="image-overlay">
                <ArrowUpRight size={27} />
              </span>
            </div>

            <span className="work-card-label">
              <span>
                <small>{item.category}</small>
                {item.title}
              </span>
              <ArrowUpRight size={19} />
            </span>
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

      {/* NAVBAR */}

      <header className="topbar">
        <a className="brand" href="#home">
          <span>Dikshit Rajput<span className="brand-highlight"></span></span>
        </a>

        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#editing">Editing</a>
          <a href="#photography">Photography</a>
          <a href="#about">About</a>
          <a href="#contact" className="nav-contact">Contact ↗</a>
        </nav>
      </header>


      {/* HERO SECTION */}

      <section className="hero" id="home">

        <div className="hero-copy">

          <div className="hero-status">
            <span className="status-dot"></span>
            PHOTOGRAPHY & CREATIVE EDITING
          </div>

          <h1>
            Capturing
            <span>Moments.</span>
            Creating
            <span className="gradient-text">Stories.</span>
          </h1>

          <p className="hero-intro">
            Hi, I'm Dikshit Rajput. I enjoy capturing beautiful moments
            and transforming ordinary photographs into extraordinary
            visual experiences.
          </p>

          <div className="hero-buttons">
            <a className="button button-dark" href="#photography">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a className="button button-light" href="#contact">
              Let's Connect
            </a>
          </div>

          <div className="hero-bottom">
            <div className="hero-stat">
              <Sparkles size={18} />
              <span>Creative Vision</span>
            </div>
            <div className="hero-stat">
              <Camera size={18} />
              <span>Photography</span>
            </div>
            <div className="hero-stat">
              <ImageIcon size={18} />
              <span>Photo Editing</span>
            </div>
          </div>

        </div>


        {/* 3D PROFILE IMAGE */}

        <div className="hero-visual">

          <div className="visual-glow"></div>

          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="floating-card">
            <div className="floating-card-top">
              <span>CREATIVE PORTFOLIO</span>
              <Sparkles size={17} />
            </div>

            <div className="profile-frame">
              <img
                src="/images/dikshit.jpeg"
                alt="Dikshit Rajput"
                className="hero-image"
              />
            </div>

            <div className="floating-card-bottom">
              <div>
                <h3>Dikshit Rajput</h3>
                <p>Photographer & Editor</p>
              </div>
              <div className="profile-camera">
                <Camera size={23} />
              </div>
            </div>
          </div>

          <div className="floating-badge badge-top">
            <Aperture size={19} />
            <span>Creative Vision</span>
          </div>

          <div className="floating-badge badge-bottom">
            <Sparkles size={19} />
            <span>Every Frame Matters</span>
          </div>

        </div>

      </section>


      {/* IMAGE EDITING */}

      <Gallery
        title="Image Editing"
        items={editingWork}
        onSelect={setSelectedImage}
      />


      {/* PHOTOGRAPHY */}

      <Gallery
        title="Photography"
        items={photographyWork}
        onSelect={setSelectedImage}
      />


      {/* ABOUT */}

      <section className="about section" id="about">

        <div className="section-title">
          <p className="eyebrow"><Sparkles size={15} /> WHO I AM</p>
          <h2>Creativity in<br />
            every <span className="gradient-text">frame.</span>
          </h2>
        </div>

        <div className="about-content">
          <p className="about-text">
            I'm passionate about photography and image editing.
            I love exploring colors, experimenting with visual styles,
            improving photographs, and capturing everyday moments
            from a creative perspective.
          </p>

          <p className="about-text">
            For me, every photograph tells a story. I'm always learning,
            experimenting with new ideas, and improving my creative skills.
          </p>

          <div className="about-tag">
            <Camera size={18} />
            <span>Passion for Visual Storytelling</span>
          </div>
        </div>

      </section>


      {/* CONTACT */}

      <section className="contact section" id="contact">

        <div className="contact-glow"></div>

        <p className="eyebrow"><Sparkles size={15} /> LET'S CONNECT</p>

        <h2>
          Let's create something
          <span className="gradient-text"> amazing.</span>
        </h2>

        <p className="contact-copy">
          Have an idea, a project, or simply want to connect?
          Feel free to reach out.
        </p>

        <div className="contact-links">

          <a className="contact-link" href="tel:+917456999224">
            <Phone size={19} />
            <span>+91 7456999224</span>
            <ArrowUpRight size={16} />
          </a>

          <a className="contact-link" href="mailto:dikshitr143@gmail.com">
            <Mail size={19} />
            <span>Email</span>
            <ArrowUpRight size={16} />
          </a>

          <a
            className="contact-link"
            href="https://www.linkedin.com/in/dikshit-rajput-a239ba263"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin size={19} />
            <span>LinkedIn</span>
            <ArrowUpRight size={16} />
          </a>

          <a
            className="contact-link"
            href="https://www.facebook.com/profile.php?id=100023359269310"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebook size={19} />
            <span>Facebook</span>
            <ArrowUpRight size={16} />
          </a>

          <a
            className="contact-link"
            href="https://www.instagram.com/im__dikshit"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram size={19} />
            <span>Instagram</span>
            <ArrowUpRight size={16} />
          </a>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="footer">
        <a className="brand" href="#home">
          <Camera size={19} />
          <span>Dikshit<span className="brand-highlight">.</span></span>
        </a>

        <p>Photography & Creative Editing</p>

        <span>© {new Date().getFullYear()} Dikshit Rajput</span>
      </footer>


      {/* IMAGE LIGHTBOX */}

      {selectedImage && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="lightbox-close"
            type="button"
            aria-label="Close image"
            onClick={() => setSelectedImage(null)}
          >
            <X size={25} />
          </button>

          <img
            src={selectedImage.image}
            alt={selectedImage.title}
            onClick={(event) => event.stopPropagation()}
          />

          <p>{selectedImage.title}</p>
        </div>
      )}

    </main>
  )
}