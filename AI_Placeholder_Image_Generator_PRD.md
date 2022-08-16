# Product Requirements Document (PRD)

**Project Title:** AI Placeholder Image Generator
**Category:** Vanilla JS & Node.js - AI Frontend/Backend Utilities
**Target Audience:** Web Designers, Frontend Developers.

## 1. Executive Summary & Objective
Standard placeholder services (like `via.placeholder.com`) just return a grey box. The "AI Placeholder Image Generator" allows developers to use a URL scheme like `/api/image?prompt=happy_golden_retriever&w=400&h=300`. The Node.js backend intercepts the request, calls DALL-E or Stable Diffusion, resizes it, caches it locally, and returns a high-quality placeholder image.

## 2. Core Features & Capabilities
- **URL Query Parsing:** Reads `?prompt`, `?w` (width), and `?h` (height) from the HTTP GET request.
- **Image Generation:** Calls an AI Image API (e.g., DALL-E 3) to generate the image based on the prompt.
- **Image Resizing:** Uses `sharp` (Node.js library) to crop/resize the generated image to the exact requested dimensions.
- **LRU Caching:** Saves the generated image to disk with a hash of the prompt and dimensions to prevent burning API credits on page reloads.

## 3. Technical Specifications & Architecture
- **Language:** Node.js.
- **Paradigm:** REST Image Server.
- **Dependencies (Backend):** `express`, `openai`, `sharp`, `crypto`.

### 3.1 Required Directory Structure
```text
AI_Placeholder_Image_Generator/
├── AI_Placeholder_Image_Generator_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── index.js
│   ├── image_ai.js
│   ├── resizer.js
│   └── cache_manager.js
└── tests/
    └── test.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Developer API" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup Node Image API server`.
  - **Commit 2:** Message: `Integrate DALL-E for placeholder generation`.
  - **Commit 3:** Message: `Add Sharp for resizing and local file caching`.

## 5. Security & Edge Cases
- **Denial of Service (DoS):** Generating images is slow and expensive. The endpoint MUST have strict rate-limiting (e.g., 5 requests per IP per minute) and a maximum dimension limit (e.g., max 1024x1024) to prevent server overload.
