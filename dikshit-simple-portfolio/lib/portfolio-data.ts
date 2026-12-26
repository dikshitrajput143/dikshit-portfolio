export const profile = {
  name: "Dikshit Rajput",
  role: "Photographer & Photo Editor",
  email: "dikshitr143@gmail.com",
  phone: "+91 74569 99224",
  phoneHref: "tel:+917456999224",
  location: "India · Working with clients anywhere",
  availability: "Available for freelance work & collaborations",
  bio: [
    "Photography, for me, starts with noticing — the way evening light lands on a wall, a butterfly holding still on clover, a river town seen from a ridge. I shoot what catches my eye, then take it into editing to refine colour, light and mood until the frame feels the way the moment did.",
    "I'm mostly self-taught and always experimenting — with new grades, new compositions and new ways to tell a small story in a single image. Whether it's one photo that needs retouching or a full set of edits for your socials, I care about the details that make a picture feel finished.",
  ],
} as const

export const navLinks = [
  { label: "Edits", href: "#edits" },
  { label: "Photography", href: "#photography" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const

export const hero = {
  eyebrow: "Photography & Photo Editing",
  titleLead: "I chase light,",
  titleAccent: "then I shape it.",
  intro: "I'm Dikshit Rajput — a photographer and photo editor who finds quiet moments in ordinary places and edits them into frames that feel like memories.",
  primaryCta: { label: "Explore the work", href: "#edits" },
  secondaryCta: { label: "Start a project", href: "#contact" },
  portrait: {
    src: "/images/dikshit.jpeg",
    alt: "Dikshit Rajput standing on rocks beside a mountain river, arms folded",
    width: 960,
    height: 1280,
  },
  print: {
    src: "/images/n8.jpeg",
    alt: "",
    width: 1280,
    height: 960,
  },
  caption: "Rare sighting: the photographer, not the photo.",
} as const

export const editsSection = {
  eyebrow: "Selected edits",
  titleLead: "Before, after, and",
  titleAccent: "everything in between.",
  description:
    "Colour grades, retouches and creative edits made in Photoshop. Where there's a before shot, drag the handle and see the difference for yourself.",
} as const

export const editCategories = [
  "All work",
  "Photo Editing",
  "Social Media Creatives",
  "Posters & Banners",
  "Thumbnails",
  "Photo Retouching",
] as const

export type EditCategory = (typeof editCategories)[number]

export type EditProject = {
  title: string
  category: Exclude<EditCategory, "All work">
  image: string
  before?: string
  description: string
}

// Replace the sample image URLs below with your own edited originals.
export const editProjects: EditProject[] = [
  {
    title: "After the Last Light",
    category: "Photo Editing",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",
    before: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    description:
      "A cinematic landscape grade — deeper contrast, cooler shadows and a softer dusk palette that lets the horizon breathe.",
  },
  {
    title: "Room Full of Ideas",
    category: "Social Media Creatives",
    image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1000&q=85",
    description:
      "An event frame re-cropped and graded for the feed — cool architectural whites balanced against the warm tones of the crowd.",
  },
  {
    title: "A Quiet Kind of Blue",
    category: "Posters & Banners",
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=85",
    description:
      "An atmospheric poster direction that pairs ocean texture with a minimal editorial frame.",
  },
  {
    title: "One More Take",
    category: "Thumbnails",
    image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1000&q=85",
    description:
      "A thumbnail concept built around a behind-the-scenes edit — bright screen highlights and a warm desk setup that reads at a glance.",
  },
  {
    title: "Soft Focus Study",
    category: "Photo Retouching",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85",
    before: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=1000&q=85",
    description:
      "A portrait retouch focused on natural skin texture, gentle contrast and balanced, soft light.",
  },
  {
    title: "The Long Way Home",
    category: "Photo Editing",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1000&q=85",
    description:
      "A warm cinematic grade that turns a familiar landscape into a quiet story setting.",
  },
]

export const photographySection = {
  eyebrow: "Through the lens",
  titleLead: "Ordinary places, seen",
  titleAccent: "a little closer.",
  description:
    "Frames from walks, hilltops and slow evenings — the raw photographs that usually become the starting point for an edit. Click any photo to view it full-size.",
} as const

export type Photograph = {
  src: string
  title: string
  tag: string
  alt: string
  caption: string
  width: number
  height: number
}

// Photos live in public/images. Update the titles, tags and alt text to match your own shoots.
export const photographs: Photograph[] = [
  {
    src: "/images/n2.jpeg",
    title: "Bridges Across the River",
    tag: "Landscape",
    alt: "Wide view from a hilltop of a river crossed by several bridges, with layers of blue hills fading into a hazy sky",
    caption: "Looking down on the river and its bridges from the ridge.",
    width: 1280,
    height: 855,
  },
  {
    src: "/images/n1.jpeg",
    title: "Hoverfly on Mustard",
    tag: "Macro",
    alt: "A hoverfly resting on small yellow mustard flowers against a softly blurred green background",
    caption: "Patience, a little luck, and one very still hoverfly.",
    width: 843,
    height: 1040,
  },
  {
    src: "/images/n4.jpeg",
    title: "Sunset Behind Bare Trees",
    tag: "Golden hour",
    alt: "The sun setting low behind bare winter trees and a utility pole, filling the sky with orange and soft yellow",
    caption: "The last few minutes of colour before the light folds away.",
    width: 720,
    height: 1040,
  },
  {
    src: "/images/n6.jpeg",
    title: "White Butterfly on Clover",
    tag: "Macro",
    alt: "A white butterfly with delicate dark veins perched on clover flowers in a green field",
    caption: "A white butterfly holding still on clover.",
    width: 1040,
    height: 557,
  },
  {
    src: "/images/n8.jpeg",
    title: "Evening Clouds",
    tag: "Sky",
    alt: "Golden clouds drifting across an evening sky above silhouetted treetops, with a single bird perched on a wall",
    caption: "Golden clouds, one perched bird, and a sky doing all the work.",
    width: 1280,
    height: 960,
  },
  {
    src: "/images/n3.jpeg",
    title: "Pale Rose in Bloom",
    tag: "Flora",
    alt: "A pale yellow rose in full bloom in a garden, framed against soft green foliage",
    caption: "A single pale rose, shot in the afternoon shade.",
    width: 788,
    height: 1040,
  },
  {
    src: "/images/n5.jpeg",
    title: "Cloud Break",
    tag: "Sky",
    alt: "The sun breaking through heavy grey clouds, casting a bright burst of light and a soft lens flare",
    caption: "The moment the sun found a gap in the clouds.",
    width: 988,
    height: 1040,
  },
  {
    src: "/images/n7.jpeg",
    title: "The Valley from the Ridge",
    tag: "Landscape",
    alt: "A riverside town spread across a valley beneath forested hills, seen from a high ridge under a clear blue sky",
    caption: "A valley town, a winding river, and a vantage point worth the climb.",
    width: 1280,
    height: 960,
  },
]

export const aboutSection = {
  eyebrow: "About me",
  titleLead: "The eye behind",
  titleAccent: "the edits.",
  skillsTitle: "What I bring",
  toolsTitle: "Tools I use",
  processTitle: "How we'll work together",
} as const

export const creativeSkills = [
  "Photo Editing",
  "Photo Retouching",
  "Colour Correction",
  "Colour Grading",
  "Thumbnail Design",
  "Visual Storytelling",
]

export const tools = [
  "Adobe Photoshop",
  "Adobe Premiere Pro",
  "Canva",
  "CapCut",
  "DaVinci Resolve",
]

export const workflow = [
  {
    number: "01",
    title: "Share your idea",
    description: "Tell me what you have and how you want it to feel — a few reference images help too.",
  },
  {
    number: "02",
    title: "Plan the direction",
    description: "We agree on the mood, colour and structure before any editing begins.",
  },
  {
    number: "03",
    title: "Edit and refine",
    description: "I build the grade, clean up the details and adjust until every frame feels intentional.",
  },
  {
    number: "04",
    title: "Deliver the result",
    description: "You get polished, platform-ready files with a simple handoff and room for a final tweak.",
  },
]

export const contactSection = {
  eyebrow: "Let's connect",
  titleLead: "Have a frame worth",
  titleAccent: "a second look?",
  description:
    "Whether it's one photo that needs retouching, a batch of edits for your socials or a collaboration idea — the quickest way to reach me is a call or an email.",
} as const

export const footerNote = "Shot and edited by hand."
