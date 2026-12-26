export const profile = {
  name: "Your Name",
  role: "Video Editor & Image Editor",
  email: "your.email@example.com",
  linkedin: "https://www.linkedin.com/in/your-profile",
  whatsapp: "https://wa.me/your-number",
  resume: "/resume.pdf",
  bio: "I’m a creative editor passionate about transforming raw footage and images into engaging visual content. I enjoy experimenting with editing styles, transitions, color, and visual storytelling to create work that makes people feel something.",
  location: "Available for opportunities worldwide",
} as const

export const imageCategories = [
  "All work",
  "Photo Editing",
  "Social Media Creatives",
  "Posters & Banners",
  "Thumbnails",
  "Photo Retouching",
] as const

export type ImageCategory = (typeof imageCategories)[number]

export type ImageProject = {
  title: string
  category: Exclude<ImageCategory, "All work">
  image: string
  before?: string
  description: string
  palette: string
}

// Replace the image URLs, copy, and colors below with your own portfolio projects.
export const imageProjects: ImageProject[] = [
  {
    title: "After the Last Light",
    category: "Photo Editing",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",
    before: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    description: "A cinematic landscape study exploring contrast, atmosphere, and a softer dusk palette.",
    palette: "from-violet-950/70 to-slate-950/10",
  },
  {
    title: "Form in Motion",
    category: "Social Media Creatives",
    image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1000&q=85",
    description: "A color-forward social concept built to feel energetic without losing its visual clarity.",
    palette: "from-fuchsia-950/70 to-transparent",
  },
  {
    title: "A Quiet Kind of Blue",
    category: "Posters & Banners",
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=85",
    description: "An atmospheric poster direction balancing ocean textures with a minimal editorial frame.",
    palette: "from-blue-950/70 to-transparent",
  },
  {
    title: "One More Take",
    category: "Thumbnails",
    image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1000&q=85",
    description: "A punchy thumbnail concept designed to read clearly at a glance and invite a closer look.",
    palette: "from-amber-950/70 to-transparent",
  },
  {
    title: "Soft Focus Study",
    category: "Photo Retouching",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85",
    before: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=1000&q=85",
    description: "A portrait retouching study focused on natural skin texture and balanced, soft light.",
    palette: "from-rose-950/65 to-transparent",
  },
  {
    title: "The Long Way Home",
    category: "Photo Editing",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1000&q=85",
    description: "A cinematic color grade that turns a familiar landscape into a quiet story setting.",
    palette: "from-emerald-950/70 to-transparent",
  },
]

export const videoCategories = [
  "All edits",
  "Instagram Reels",
  "YouTube Videos",
  "Promotional Videos",
  "Cinematic Edits",
  "Motion Graphics",
] as const

export type VideoCategory = (typeof videoCategories)[number]

export type VideoProject = {
  title: string
  category: Exclude<VideoCategory, "All edits">
  thumbnail: string
  duration: string
  videoUrl: string
  description: string
}

// Add a local /videos/file.mp4, direct MP4 URL, or YouTube URL to videoUrl.
export const videoProjects: VideoProject[] = [
  {
    title: "A Study in Stillness",
    category: "Cinematic Edits",
    thumbnail: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85",
    duration: "00:42",
    videoUrl: "",
    description: "A cinematic edit concept built around pacing, natural textures, and a restrained grade.",
  },
  {
    title: "Made for the Moment",
    category: "Instagram Reels",
    thumbnail: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=85",
    duration: "00:18",
    videoUrl: "",
    description: "A short-form edit concept with a quick hook and a clean rhythm from cut to cut.",
  },
  {
    title: "The Little Details",
    category: "YouTube Videos",
    thumbnail: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
    duration: "04:26",
    videoUrl: "",
    description: "A long-form storytelling concept with considered b-roll, pacing, and sound-led transitions.",
  },
  {
    title: "A Different Perspective",
    category: "Promotional Videos",
    thumbnail: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85",
    duration: "00:31",
    videoUrl: "",
    description: "A promotional edit concept that pairs a strong opening image with a focused visual arc.",
  },
  {
    title: "Color / Form / Feeling",
    category: "Motion Graphics",
    thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1000&q=85",
    duration: "00:24",
    videoUrl: "",
    description: "A motion study exploring graphic movement, shape, and transitions in a tight loop.",
  },
  {
    title: "Between Two Places",
    category: "Cinematic Edits",
    thumbnail: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",
    duration: "01:12",
    videoUrl: "",
    description: "A travel-film concept focused on intentional shot selection and atmospheric color.",
  },
]

export const creativeSkills = [
  "Video Editing",
  "Image Editing",
  "Color Correction",
  "Color Grading",
  "Transitions & Effects",
  "Photo Retouching",
  "Thumbnail Design",
  "Visual Storytelling",
]

export const softwareSkills = [
  "Adobe Photoshop",
  "Adobe Premiere Pro",
  "Canva",
  "CapCut",
  "DaVinci Resolve",
]

export const workflow = [
  { number: "01", title: "Understand the project", description: "Get clear on the audience, the message, and what success looks like." },
  { number: "02", title: "Plan the creative direction", description: "Shape a visual approach, references, and an edit structure before the timeline." },
  { number: "03", title: "Edit and refine", description: "Build the story, refine the details, and make every frame feel intentional." },
  { number: "04", title: "Deliver the final result", description: "Export polished, platform-ready work and keep the handoff simple." },
]
