# HAYÁ Homepage & Waitlist Blueprint (V2)

This document outlines the section-by-section layout for the HAYÁ homepage, incorporating a dynamic hero video and a refined design language based on your inspirations.

---

## Overall Design Language (Inspired by Dribbble)

**Aesthetic:** Clean, soft, and architectural. We will use rounded containers for content sections, creating a feeling of flow and intentional design, inspired by your "Lorada Store" example.

**Typography:** Bold, confident, and editorial for headlines, paired with a clean, readable font for body text. This echoes the "CleanPro" inspiration.

**Color Palette:** Primarily warm, sophisticated neutrals (creams, beige, warm greys) to let the clothing textures and colors stand out.

---

## SECTION 1: THE HERO (ABOVE THE FOLD)

**Purpose:** To immediately establish the brand's aesthetic and core promise with a captivating, high-tech visual.

**Visual:** A full-screen, AI-generated video (e.g., using Google VEO or similar tools). The video will feature a model standing in a minimalist, architectural space. In a seamless, rapid sequence, the core pieces of the "Founding 6" collection will materialize on her, showcasing different combinations. 

For example: 
- The video starts with her in the Precision Trousers and Second Skin Knit
- Fluidly transforms to add the Architect Blazer
- Transitions to the Transition Dress

The effect is magical, modern, and instantly communicates versatility. This directly incorporates the dynamic clothing-change concept from your inspiration.

**Text Overlay:**
- **Headline:** HAYÁ (Elegant, large font)
- **Tagline:** Where Strength Meets Style. (Smaller, refined font)
- **Body Copy (Pre-Launch):** "Precision-crafted essentials for the multi-dimensional woman. The founding collection arrives Autumn 2025."
- **Call to Action (Pre-Launch):** A single, elegant button: **[ Join The Waitlist ]**
- **Call to Action (Live Store):** **[ Shop The Collection ]**

**Layout:** Text is centered or justified to one side, ensuring maximum readability against the dynamic video background. Consider a subtle overlay or gradient to ensure text legibility.

---

## SECTION 2: BRAND MANIFESTO

**Purpose:** To connect with the customer on an emotional level. This brings the "About Us" story to the forefront.

**Layout:** A two-column design within a soft, rounded container.

**Left Column (or Top on Mobile):** A striking, editorial-style image. Perhaps a portrait of the founder in her element (not looking at the camera), or a detail shot of a garment's construction—showing hands draping fabric, or close-up of stitching.

**Right Column (or Bottom on Mobile):** The core brand story.

- **Headline:** Designed with the precision of a CFO, the soul of an artist.
- **Body:** A concise version of the brand narrative (approx. 50-70 words). 

*"HAYÁ was born from two worlds: the structure of numbers and the soul of fashion. We create investment pieces for women who refuse to be one thing. Engineered for versatility, each piece is a quiet statement of strength and elegance."*

- **Link:** **[ Read Our Story ]** (Links to a full "About" page on the live site)

---

## SECTION 3: THE FOUNDING COLLECTION TEASER

**Purpose:** To build desire and give a concrete preview of the product without revealing everything.

**Layout:** A curated, horizontally scrolling or grid-based gallery of 3-4 images. These are not standard e-commerce product shots. They are artistic "detail" shots that emphasize craftsmanship and quality.

**Image Examples:**
- **Image 1:** The sharp lapel and shoulder of "The Architect Blazer"
- **Image 2:** The perfect drape of the fabric on "The Precision Trouser"
- **Image 3:** The subtle cuff detail of "The Foundation Shirt"
- **Image 4 (Optional):** Texture close-up showing fabric quality

**Text:**
- **Headline:** The Founding 6.
- **Sub-headline:** "A capsule of six essential pieces, engineered to build your wardrobe's foundation. Arriving soon."

*(This section would be replaced with a full product grid on the live store)*

---

## SECTION 4: THE FOUNDER'S NOTE (SOCIAL PROOF & AUTHENTICITY)

**Purpose:** To humanize the brand and build a direct connection with the founder.

**Layout:** A simple, elegant, and personal section with ample whitespace.

**Visual:** A small, warm, circular portrait of the founder (professional but approachable—perhaps in the studio or working on designs).

**Text:** Formatted to look like a personal note—using a handwritten-style or warm serif font.

*"I created HAYÁ because I believe the clothes we wear should be as intelligent, versatile, and resilient as we are. This is more than a brand; it's a new uniform for the lives we lead. I can't wait to share it with you."*

**– Hidayat Yekini, Founder**

**Social Links:** Small, minimalist icons for Instagram, etc. (positioned subtly below the note)

---

## SECTION 5: FINAL CALL TO ACTION (WAITLIST FORM)

**Purpose:** The final, clear action for the user on the pre-launch page. This section is the most important for conversion.

**Layout:** Full-width section with a subtle, textured background color (e.g., a warm grey, soft olive, or muted terracotta).

**Headline:** Become a Founding Member.

**Body Copy:** "Join the waitlist for exclusive first access to the collection, a private launch-day discount, and stories from behind the brand."

**Input Form:** 
- A single, clean input field for **[ Email Address ]**
- A prominent **[ Subscribe ]** or **[ Join Now ]** button
- Optional: Small checkbox for "I agree to receive updates from HAYÁ" (for compliance)

**Trust Element:** Below the form, add: *"We respect your inbox. Unsubscribe anytime."*

*(On the live store, this section would be replaced by a general newsletter sign-up or a featured collection)*

---

## SECTION 6: FOOTER

**Purpose:** Standard navigation and legal information.

**Layout:** Clean, simple, three-column layout (stacks to single column on mobile).

**Column 1: Links**
- Contact
- FAQ
- Our Story
- Shipping & Returns (for live store)

**Column 2: Connect**
- Social Media Icons (Instagram, Pinterest, LinkedIn)
- Email: hello@haya.com

**Column 3: Legal**
- © 2025 HAYÁ. All Rights Reserved.
- Privacy Policy
- Terms of Service

---

## HOW THIS WORKS (TECHNICAL IMPLEMENTATION PLAN)

### Phase 1 (Pre-Launch):
We will build this entire layout on a single page within Shopify. We will then set this page as our **"Password Page"** (Shopify's built-in password protection feature). 

- The **[ Join The Waitlist ]** button and the final form will both link to Shopify's built-in customer email capture
- This allows us to collect emails and build anticipation
- No coding required—all done through Shopify's page builder or simple theme customization

### Phase 2 (Launch):
On launch day:
1. We disable the password protection
2. The page we built becomes the live homepage
3. We update the Call-to-Action buttons to link to the product pages
4. The site is officially open for business

**Benefits:** No migration, no wasted effort, seamless transition from pre-launch to launch.

---

## DESIGN BEST PRACTICES & NOTES

### Video Considerations:
- Keep video file size under 10MB for optimal loading
- Provide a fallback static image for slow connections
- Ensure video is optimized for mobile (vertical or square format option)
- Consider autoplay with mute enabled (better user experience)

### Mobile Optimization:
- All sections should stack vertically on mobile
- Maintain readability and touch-target sizes
- Test horizontal scroll on "Founding Collection Teaser"
- Ensure form is easy to complete on mobile keyboards

### Performance:
- Lazy load images below the fold
- Compress all images (WebP format recommended)
- Test page load speed (aim for under 3 seconds)

### Accessibility:
- Ensure sufficient color contrast for all text
- Add alt text to all images
- Make form accessible with proper labels
- Ensure video has captions if dialogue is included

---

## SUCCESS METRICS TO TRACK

**Pre-Launch:**
- Waitlist sign-up rate (aim for 20-30% conversion of visitors)
- Traffic sources (which channels drive most sign-ups)
- Time on page (engaging content = longer time)
- Bounce rate (should be under 50%)

**Post-Launch:**
- Conversion rate from homepage to product pages
- Average order value
- Email capture rate from live newsletter form
- Return visitor rate

---

## INSPIRATION REFERENCE

**Dribbble Examples Referenced:**
- "Lorada Store" - Rounded containers and soft, flowing layouts
- "CleanPro" - Editorial typography and confident headlines

**Design Philosophy:**
Clean, architectural, and intentional. Every element serves a purpose. No clutter, no confusion—just beautiful, functional design that lets the clothes and story shine.

---

*Document Version: 2.0  
Last Updated: September 2025  
Status: Ready for Development*