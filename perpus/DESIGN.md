# Integrated Digital Library System - Design System

This document outlines the design system, color palette, and typography for the **Integrated Digital Library System** (Digital Library Management System).

---

## Brand & Style

This design system is built on the principles of **Modern Corporate** design, specifically tailored for academic and professional environments. The brand personality is scholarly yet technologically advanced, prioritizing focus and ease of use.

The emotional response should be one of "structured calm" — where the depth of information is balanced by a spacious, breathable UI. We avoid unnecessary ornamentation to ensure that the content (books, data, and members) remains the primary focus. The aesthetic utilizes high-quality typography and intentional whitespace to differentiate the platform from cluttered legacy library systems.

---

## Color Palette

### Primary & Brand Colors

| Color | Hex | Role & Usage |
| :--- | :--- | :--- |
| **Primary** | `#00685f` (Override: `#0d9488`) | Used for buttons, active navigation states, and key highlights. Evokes a sense of knowledge and tranquility. |
| **Primary Container** | `#008378` | Darker container color for primary elements. |
| **On Primary** | `#ffffff` | Text/icons on primary background. |
| **On Primary Container** | `#f4fffc` | Text/icons on primary container background. |
| **Primary Fixed** | `#89f5e7` | Fixed light variant for primary colors. |
| **Primary Fixed Dim** | `#6bd8cb` | Dimmed variant for primary fixed. |

### Neutrals & Backgrounds

| Color | Hex | Role & Usage |
| :--- | :--- | :--- |
| **Background** | `#f8f9ff` | Primary application canvas background, soft and low-glare. |
| **On Background** | `#0b1c30` | Core text color for readability. |
| **Surface** | `#f8f9ff` | Standard surface color. |
| **Surface Bright** | `#f8f9ff` | Highlighted surface color. |
| **Surface Dim** | `#cbdbf5` | Slightly darker surface color for subtle contrasts. |
| **Surface Container Lowest** | `#ffffff` | Pure white, used for cards and surface containers to create a distinct layering effect. |
| **Surface Container Low** | `#eff4ff` | Lower emphasis surface container. |
| **Surface Container** | `#e5eeff` | Standard surface container background. |
| **Surface Container High** | `#dce9ff` | High emphasis surface container. |
| **Surface Container Highest** | `#d3e4fe` | Highest emphasis surface container. |
| **On Surface** | `#0b1c30` | Text/icons on surface elements. |
| **On Surface Variant** | `#3d4947` | Medium-emphasis text and secondary information. |
| **Outline** | `#6d7a77` | Standard borders and dividers. |
| **Outline Variant** | `#bcc9c6` | Soft/subtle borders and dividers. |

### Secondary & Tertiary Colors

| Color | Hex | Role & Usage |
| :--- | :--- | :--- |
| **Secondary** | `#565e74` (Override: `#0f172a`) | Used for auxiliary actions, secondary text, and icons. |
| **Secondary Container** | `#dae2fd` | Secondary container color. |
| **On Secondary** | `#ffffff` | Text/icons on secondary elements. |
| **On Secondary Container** | `#5c647a` | Text/icons on secondary container elements. |
| **Secondary Fixed** | `#dae2fd` | Fixed variant for secondary colors. |
| **Secondary Fixed Dim** | `#bec6e0` | Dimmed variant for secondary fixed. |
| **Tertiary** | `#924628` | Accent color for special callouts. |
| **Tertiary Container** | `#b05e3d` | Tertiary container. |
| **On Tertiary** | `#ffffff` | Text/icons on tertiary elements. |
| **Tertiary Fixed** | `#ffdbce` | Fixed variant for tertiary colors. |
| **Tertiary Fixed Dim** | `#ffb59a` | Dimmed variant for tertiary fixed. |

### Semantic Colors

| Color | Hex | Role & Usage |
| :--- | :--- | :--- |
| **Success / Available** | (Emerald / Green) | Indication for "Available" items. |
| **Warning / Reserved** | (Amber) | Indication for "Reserved" items. |
| **Error / Overdue** | `#ba1a1a` | Alert states, warnings, and "Overdue" indicator. |
| **Error Container** | `#ffdad6` | Container background for error alerts. |
| **On Error** | `#ffffff` | Text/icons on error background. |

---

## Typography

The design system exclusively utilizes **Inter** as its primary typeface to leverage its exceptional legibility in data-heavy environments. Visual hierarchy is established through font weight and text color rather than excessive size differences.

### Text Styles

| Style Name | Font Family | Font Size | Font Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Large** | Inter | `48px` | `700` (Bold) | `56px` | `-0.02em` |
| **Headline Large** | Inter | `32px` | `600` (SemiBold) | `40px` | `-0.01em` |
| **Headline Large (Mobile)** | Inter | `28px` | `600` (SemiBold) | `36px` | — |
| **Headline Medium** | Inter | `24px` | `600` (SemiBold) | `32px` | — |
| **Title Large** | Inter | `20px` | `600` (SemiBold) | `28px` | — |
| **Body Large** | Inter | `16px` | `400` (Regular) | `24px` | — |
| **Body Medium** | Inter | `14px` | `400` (Regular) | `20px` | — |
| **Label Medium** | Inter | `12px` | `500` (Medium) | `16px` | `0.01em` |

*Note: For tabular data, use `body-md` for standard entries and `label-md` for column headers (often set in all-caps with subtle tracking).*

---

## Spacing & Layout

Spacing follows an **8px linear scale** to ensure layout math is predictable and consistent.

- **Grid Philosophy:**
  - **Desktop:** 12-column grid with a fixed 280px sidebar. Content is housed in a max-width container of 1440px.
  - **Tablet:** 8-column grid. The sidebar collapses into a hamburger menu or a slim icon-only rail.
  - **Mobile:** 4-column grid with 1rem side margins.
- **Key Spacing Tokens:**
  - **Base Unit:** `8px`
  - **Container Padding:** `2rem` (`32px`)
  - **Gutter:** `1.5rem` (`24px`)
  - **Sidebar Width:** `280px`
  - **Card Gap:** `1.5rem` (`24px`)

---

## Elevation & Depth

Hierarchy is established via **Tonal Layers** combined with **Ambient Shadows** instead of heavy borders to maintain a modern look.

- **Level 0 (Background):** Slate-50 (`#f8f9ff`). No shadow.
- **Level 1 (Cards/Tables):** White (`#ffffff`) with a very soft, diffused shadow:
  ```css
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.05), 0 1px 2px rgba(15, 23, 42, 0.03);
  ```
- **Level 2 (Dropdowns/Modals):** White (`#ffffff`) with a more pronounced elevation shadow:
  ```css
  box-shadow: 0 10px 15px -3px rgba(15, 23, 42, 0.1);
  ```
- **Hover Interactions:** Hovering over elements (like book cards) transitions to a slight upward translation (`-2px`) and a deeper shadow.

---

## Shapes & Radii

Rounded corners are used consistently to soften the professional aesthetic.

- **Standard Components:** Buttons, Input Fields, and Cards use the `0.5rem` (`8px`) base radius.
- **Status Indicators:** Member type chips and status badges use `rounded-full` (pill) shape to distinguish them from functional elements.
- **Selection States:** Navigation sidebar active states use a partial pill or rounded rectangle.

---

## Component Specifications

### Card-Based Catalog
Book cards must include a high-aspect-ratio book cover, title (limit 2 lines), author, and a subtle availability badge. The entire card is a hit area, with primary actions (e.g., "Borrow") appearing as a ghost button on hover.

### Sidebar Navigation
The admin sidebar uses a dark theme (Slate-900) to contrast with the light content area. Links consist of a 24px icon and a label. Active states are indicated by the Deep Teal color and a vertical bar on the left edge.

### Data Tables
Tables are designed for high-density management. Use 1px Slate-100 borders for rows, no vertical borders. Row hover states use Slate-50. Action buttons in tables (Edit/Delete) are icon-only to reduce visual noise.

### Status Indicators
- **Faculty:** Deep Teal background with white text.
- **Student:** Slate-100 background with Slate-700 text.
- **External:** Thin Slate-200 border with Slate-600 text.

### Input Fields
Inputs use a white background with a Slate-200 border. On focus, the border transitions to Deep Teal with a subtle 2px outer glow (Teal at 10% opacity).
