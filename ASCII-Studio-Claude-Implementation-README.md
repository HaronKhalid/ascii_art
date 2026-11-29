# ASCII Studio --- Redesign & Implementation Brief

> **Purpose:** This document is the implementation brief for Claude
> Code. Use it to redesign the existing ASCII Studio application while
> preserving its working image-to-ASCII functionality.
>
> **Product direction:** A polished, hybrid creative workspace combining
> a modern image editor with subtle terminal-inspired details.
>
> **Brand palette:** Digital Takhleeq-inspired deep navy, warm gold,
> creamy white, and restrained slate neutrals.

------------------------------------------------------------------------

## 1. Instructions for Claude Code

You are working on an existing application, not starting an unrelated
replacement project.

Repository / live application: - Live app:
https://haronkhalid.github.io/ascii_art/ - GitHub repository: inspect
the repository connected to this project or the local working directory
before making changes.

### Non-negotiable workflow

1.  **Inspect before editing.**
    -   Read the current source tree, package files, README,
        build/deployment configuration, and all rendering-related code.
    -   Identify the current framework and build system. Do not assume a
        framework.
    -   Run the application locally and test the existing functionality
        before changing it.
    -   Document the current features and how each is implemented.
2.  **Preserve existing behavior.**
    -   Do not discard or rewrite a working ASCII rendering engine just
        to match the proposed architecture.
    -   Reuse existing functions and dependencies where practical.
    -   Preserve all current import, conversion, adjustment, clipboard,
        and export behavior.
    -   If a current feature is broken, isolate the issue and fix it
        without removing unrelated behavior.
3.  **Implement in small, verifiable stages.**
    -   First establish the design tokens and responsive layout.
    -   Then migrate the existing controls into the new layout.
    -   Then add or improve features in priority order.
    -   Run build checks and manual regression tests after each
        significant stage.
4.  **Avoid unnecessary dependencies.**
    -   Keep the current stack if it is suitable.
    -   Recommend a migration only when inspection reveals a concrete
        limitation.
    -   Do not introduce React, a backend, authentication, analytics, or
        a database without a demonstrated need.
5.  **Keep processing local.**
    -   Images should remain in the browser by default.
    -   Do not upload user images to a server or third-party API.
    -   Do not add tracking or telemetry without explicit approval.
6.  **Report honestly.**
    -   Do not claim a feature is complete unless it works.
    -   List files changed, features implemented, tests run, known
        limitations, and deployment instructions at the end.

------------------------------------------------------------------------

## 2. Product vision

ASCII Studio turns images and text into customizable ASCII artwork.

It should feel like a focused creative tool rather than a generic
settings form. The artwork is the primary content; the controls are
secondary and organized around it.

### Product principles

-   **Artwork first:** The central preview receives the largest share of
    the workspace.
-   **Immediate feedback:** Changes should update the preview quickly
    and predictably.
-   **Creative control:** Character sets, density, color, tone, and
    output dimensions are adjustable.
-   **Privacy by default:** Image processing happens locally in the
    browser.
-   **Low friction:** Users can start without creating an account.
-   **Responsive:** The interface remains usable on desktop, tablet, and
    mobile.
-   **Accessible:** Keyboard navigation, visible focus states, readable
    contrast, and meaningful labels.

### Target users

-   People experimenting with ASCII art.
-   Designers and creators making text-based visuals.
-   Developers who want terminal-friendly output.
-   Users who want quick image-to-text conversion without uploading
    images.

------------------------------------------------------------------------

## 3. Approved visual direction

### Design concept

**Hybrid modern creative studio + subtle terminal aesthetic.**

Keep the approved workspace layout: - Header across the top. - Narrow
vertical tool rail on the left. - Large central preview canvas. -
Properties / Render Settings panel on the right. - Status and
quick-export bar along the bottom.

Do not replace this with a conventional landing page or a dashboard full
of cards. The primary screen is the editor.

### Brand palette

Use these design tokens as the starting point:

  -----------------------------------------------------------------------
  Token                   Hex                     Intended use
  ----------------------- ----------------------- -----------------------
  Deep navy               `#0B1020`               Main application
                                                  background

  Navy surface            `#111827`               Panels and elevated
                                                  surfaces

  Navy raised             `#172033`               Inputs, menus,
                                                  secondary surfaces

  Brand gold              `#D4AF37`               Primary accent,
                                                  selected controls, key
                                                  actions

  Gold highlight          `#F0D27A`               Hover, active glow,
                                                  subtle highlights

  Cream white             `#F7F5EF`               Main text and artwork

  Slate                   `#64748B`               Muted labels, secondary
                                                  text

  Border                  `#283449`               Dividers and panel
                                                  borders

  Success                 `#43C59E`               Saved / ready /
                                                  local-processing
                                                  indicators

  Error                   `#E57373`               Errors and destructive
                                                  states
  -----------------------------------------------------------------------

Gold should be used with restraint. Do not make every border, icon, and
label gold. Keep the interface predominantly navy, with cream typography
and gold reserved for emphasis and interactive states.

### Typography

-   Interface: Inter, Geist, or the existing suitable sans-serif font.
-   ASCII preview: JetBrains Mono, IBM Plex Mono, or a system monospace
    stack.
-   Use a consistent type scale and avoid tiny labels.
-   ASCII output must use a genuinely monospaced font.

### Surface and visual treatment

-   Deep navy backgrounds with subtle tonal separation.
-   Fine slate borders rather than heavy outlines.
-   Small corner radii, consistent throughout.
-   Soft gold focus/selection accents; avoid excessive neon glow.
-   Subtle terminal grid/noise details only where they do not reduce
    readability.
-   Motion should be restrained, short, and respect
    `prefers-reduced-motion`.

------------------------------------------------------------------------

## 4. Main editor layout

### A. Header

Include: - ASCII Studio mark / wordmark. - Project title,
e.g. `Untitled Artwork`. - Optional project menu. - Undo and redo, if a
reliable history model exists. - Save Project action if local project
saving is implemented. - Primary Export dropdown.

Behavior: - Header actions must work; do not render decorative or
non-functional buttons. - Show clear saved / unsaved state when project
persistence exists. - On narrow screens, collapse secondary actions into
a menu.

### B. Left tool rail

Recommended tools: 1. **Image** --- upload, replace, paste, or drag/drop
an image. 2. **Text Art** --- convert typed text into decorative ASCII
banners. 3. **Presets** --- apply a rendering preset. 4. **Effects** ---
image adjustments and optional dithering. 5. **Layers** --- only if the
application supports multiple composited elements; otherwise keep this
out of the first release or mark it as a future feature.

Requirements: - Clearly distinguish the selected tool. - Use icons with
visible text labels on desktop. - On mobile, use a compact bottom
navigation or a collapsible tool drawer. - Do not show tools that have
no implemented functionality.

### C. Central canvas / preview

This is the most important region.

Include: - Large preview surface with a dark canvas background. -
Preview / Code toggle. - Zoom out, zoom percentage, zoom in, and Fit
controls. - Empty state with clear upload and drag/drop instructions. -
Loading / rendering state for large images. - Error state for
unsupported or unreadable images. - Optional checkerboard or neutral
preview background when transparency is relevant.

Preview requirements: - Preserve the source image aspect ratio by
default. - Use monospaced text for text-based ASCII rendering. - Keep
line height and character spacing consistent. - Ensure preview scaling
does not alter the actual export dimensions. - Provide a way to inspect
output at 100%. - Avoid unnecessary re-rendering while the user is
dragging a slider.

### D. Right-side Render Settings panel

Organize controls into collapsible sections. Suggested groups:

#### Character Set

-   Built-in character-set selector.
-   Classic density ramp.
-   Minimal / sparse ramp.
-   Detailed / high-density ramp.
-   Blocks / symbols, if supported.
-   Binary set, if supported.
-   Custom character-set input.
-   Reverse character order option.

Do not hard-code a preset as available unless the renderer supports it.

#### Resolution

-   Output width / columns.
-   Derived height based on aspect ratio, unless the user explicitly
    chooses independent dimensions.
-   Aspect ratio: Auto, 1:1, 16:9, 4:3, and a custom option if
    practical.
-   Clear minimum and maximum limits.
-   Display final output dimensions and character count.

#### Image adjustments

-   Brightness.
-   Contrast.
-   Optional saturation.
-   Optional sharpness only if implemented correctly.
-   Invert / light-dark mode.
-   Reset adjustments.

Use sensible ranges and display numeric values. Preserve the existing
adjustment behavior where possible.

#### Color Mode

-   Monochrome.
-   Single color.
-   Two-tone.
-   Gradient.
-   Full/original image color, if supported by the current renderer.

For gradient mode: - Provide a small set of useful presets. - Allow
custom start/end colors if practical. - Use gold/cream as a brand
preset, not as a forced default for every artwork.

#### Rendering options

-   Live Preview toggle.
-   Optional dithering modes if supported.
-   Character spacing / line spacing only if the rendering/export
    pipeline can preserve them.
-   Performance-friendly preview quality setting if needed.

### E. Bottom status and quick actions

Show useful information: - Ready / Rendering / Error. - Output
dimensions. - Character count. - Local processing indicator. - Copy
output. - Save PNG. - Save TXT.

Only show actions that are functional. Avoid redundant export controls
if the same actions already exist in the header; the bottom bar may
contain the most common quick actions.

------------------------------------------------------------------------

## 5. Existing functionality to preserve

During repository inspection, verify the exact current implementation.
The current app has been described as supporting the following
capabilities; test each one rather than assuming it works:

-   Image upload.
-   Drag-and-drop image input.
-   Clipboard image paste, if currently supported.
-   Image-to-ASCII conversion.
-   Custom character sets.
-   Character density adjustment.
-   Brightness and contrast.
-   Light/dark inversion.
-   Monochrome output.
-   Single-color output.
-   Two-tone output.
-   Gradient output.
-   Original/photo color mode, if currently supported.
-   Background color selection.
-   Copy generated ASCII text.
-   Download / save TXT.
-   Download / save rendered image.

### Regression rule

The redesign is not complete if the UI looks better but any previously
working capability stops working.

Create a simple feature checklist and test every item before declaring
the redesign complete.

------------------------------------------------------------------------

## 6. Feature roadmap

Do not attempt every advanced feature in one pass. Prioritize a stable
core.

### Release 1 --- Redesigned core editor

-   New navy-and-gold interface.
-   Responsive editor layout.
-   Existing image import and conversion preserved.
-   Existing character-set and image-adjustment controls preserved.
-   Preview / code view.
-   Zoom and fit controls.
-   Copy, TXT, and image export.
-   Accessible labels, keyboard focus, and useful empty/loading/error
    states.
-   Local processing indicator.

### Release 1.1 --- Better creative controls

-   Named rendering presets.
-   Better custom character-set editor.
-   Improved gradient controls.
-   Optional dithering.
-   Reset-to-default controls.
-   Undo / redo only if history is reliable.
-   Export settings such as scale and background, where supported.

### Release 1.2 --- Text Art

-   Text input.
-   Banner styles / font-like ASCII patterns.
-   Alignment.
-   Character-set selection.
-   Copy and export.

### Release 2 --- Projects and workflow

-   Save project settings locally.
-   Reopen and duplicate projects.
-   Recent projects.
-   User-created presets.
-   Batch image conversion.

### Later / experimental

-   Animated GIF-to-ASCII.
-   Video-to-ASCII.
-   Live camera-to-ASCII.
-   Shareable project files.
-   Optional gallery of example artwork.

These later features should not delay the core redesign.

------------------------------------------------------------------------

## 7. Technical architecture guidance

### First choice: preserve the current stack

Inspect the existing project and keep its framework, build tool, and
deployment approach if they are adequate.

If the current app is a small vanilla JavaScript project, a modular
structure is a reasonable direction. If it already uses React, Vue,
Svelte, or another framework successfully, do not migrate merely for
preference.

### Suggested separation of responsibilities

Keep these concerns separate, whether as files or existing modules:

-   **UI state:** selected tool, active panel, settings, preview mode,
    zoom, project state.
-   **Image loading:** file validation, decoding, drag/drop, clipboard
    input.
-   **Image processing:** pixel access, grayscale/luminance, brightness,
    contrast, inversion.
-   **Character mapping:** map pixel luminance to the selected character
    ramp.
-   **Color mapping:** monochrome, single color, two-tone, gradient,
    full color.
-   **Rendering:** render text or pixels to the preview surface.
-   **Export:** TXT, PNG, and any other format that is genuinely
    implemented.
-   **Persistence:** local project settings and presets, if added.

### Canvas and text rendering

Choose the rendering surface based on the current implementation: -
Canvas is suitable for drawing characters and exporting raster images. -
A `<pre>` element or equivalent text surface is suitable for
selectable/copyable text output. - It is reasonable to support both:
Canvas for visual preview/export and text output for code/text mode.

Avoid maintaining two independent rendering algorithms. Both output
modes should use the same calculated character/color data where
practical.

### Performance

-   Debounce or throttle expensive slider updates.
-   Avoid decoding the same source image on every control change.
-   Keep a stable copy of the original image data so adjustments do not
    compound accidentally.
-   Use a Web Worker only if profiling shows the main thread is being
    blocked or large images cause noticeable lag.
-   Cancel or ignore stale render requests when a newer settings state
    has already been requested.
-   Add sensible image dimension and memory limits.
-   Show a rendering state for expensive work.

### Browser storage

-   Use LocalStorage for small preferences only.
-   Use IndexedDB for larger project data or saved image blobs if
    project persistence is implemented.
-   Do not store large base64 image strings in LocalStorage.
-   Provide clear behavior when storage is unavailable or full.

### Privacy

-   Process images locally.
-   Do not add remote image uploads.
-   Do not add analytics or third-party image services.
-   If any future feature requires network access, explain it and obtain
    explicit product approval first.

------------------------------------------------------------------------

## 8. Export requirements

Preserve the existing export formats and verify their correctness.

### TXT

-   Plain text output.
-   Monospaced-friendly line structure.
-   Preserve newlines and characters.
-   UTF-8 encoding.
-   Copy-to-clipboard fallback when clipboard permissions are
    unavailable.

### PNG

-   Export at the intended output dimensions or a clearly documented
    scale.
-   Avoid exporting the scaled editor screenshot by accident.
-   Ensure background transparency or chosen background behavior is
    explicit.
-   Verify character alignment and font rendering.

### Future formats

-   SVG: vector text output, with safe XML escaping.
-   HTML: standalone page with embedded styling and artwork.
-   ANSI: terminal color escape sequences, where color mode supports it.

Do not label a menu item as supported until the export works and has
been tested.

------------------------------------------------------------------------

## 9. Responsive behavior

### Desktop

-   Full left tool rail.
-   Large central canvas.
-   Right inspector visible.
-   Header and bottom status bar.

### Tablet

-   Narrower tool rail.
-   Inspector may collapse into a drawer.
-   Canvas retains priority.

### Mobile

-   One primary workspace at a time.
-   Compact header.
-   Canvas first.
-   Settings in a bottom sheet or dedicated panel.
-   Tool selection in a compact bottom bar or drawer.
-   Large touch targets.
-   No horizontal page overflow.

Do not simply shrink the desktop three-column layout onto a phone.

------------------------------------------------------------------------

## 10. Accessibility and interaction quality

-   Use semantic buttons, labels, inputs, and headings.
-   Every icon-only button needs an accessible name.
-   Ensure keyboard focus is visible.
-   Controls must be keyboard operable.
-   Do not rely on gold color alone to communicate selected/error
    states.
-   Maintain sufficient contrast for text and controls.
-   Respect reduced-motion preferences.
-   Announce important status changes where appropriate.
-   Provide helpful validation messages for invalid files and settings.

------------------------------------------------------------------------

## 11. Suggested keyboard shortcuts

Implement only when shortcuts do not conflict with browser or
operating-system behavior:

  -----------------------------------------------------------------------
  Shortcut                            Action
  ----------------------------------- -----------------------------------
  `Ctrl/Cmd + O`                      Open image

  `Ctrl/Cmd + S`                      Save project, if project saving
                                      exists

  `Ctrl/Cmd + Z`                      Undo, if history exists

  `Ctrl/Cmd + Shift + Z`              Redo, if history exists

  `Ctrl/Cmd + C`                      Copy ASCII output when focus is not
                                      in an editable field

  `+` / `-`                           Zoom in / out when canvas is
                                      focused

  `0`                                 Fit canvas
  -----------------------------------------------------------------------

Always provide visible menu actions as alternatives.

------------------------------------------------------------------------

## 12. Design details and component behavior

### Buttons

-   Primary: gold fill with dark navy text.
-   Secondary: navy raised surface with a subtle border.
-   Quiet: transparent with hover surface.
-   Destructive: reserved error color.
-   Disabled: visibly disabled, not merely lower opacity if contrast
    becomes poor.

### Inputs

-   Navy raised background.
-   Slate border.
-   Cream text.
-   Gold focus ring.
-   Visible value for sliders.
-   Labels remain visible when fields contain values.

### Panels

-   Distinct from the main canvas through subtle tonal contrast.
-   Consistent spacing and borders.
-   Collapsible sections should expose their state to assistive
    technology.

### Preview

-   Keep the canvas dominant.
-   Avoid decorative sample artwork obscuring a user's actual output.
-   Empty state should explain how to upload or paste an image.
-   If showing a sample, make it clear that it is sample content.

### Brand restraint

-   Do not add the Digital Takhleeq logo unless supplied as an asset or
    explicitly requested.
-   ASCII Studio is its own product identity using the shared palette.
-   Do not turn the UI into a corporate marketing page.

------------------------------------------------------------------------

## 13. Testing checklist

### Functional tests

-   [ ] Upload a valid PNG.
-   [ ] Upload a valid JPEG/WebP where browser support permits.
-   [ ] Reject or explain unsupported files.
-   [ ] Drag and drop an image.
-   [ ] Paste an image if the current app supports it.
-   [ ] Change character set.
-   [ ] Enter a custom character set.
-   [ ] Change output width.
-   [ ] Change aspect ratio.
-   [ ] Adjust brightness and contrast.
-   [ ] Toggle inversion.
-   [ ] Test each existing color mode.
-   [ ] Change background color if supported.
-   [ ] Copy output.
-   [ ] Download TXT.
-   [ ] Download PNG.
-   [ ] Confirm exported output matches the preview settings.
-   [ ] Confirm a new image replaces the previous image cleanly.
-   [ ] Confirm reset/default controls restore expected values.

### UI tests

-   [ ] Desktop three-column layout works.
-   [ ] Tablet inspector collapses correctly.
-   [ ] Mobile layout has no horizontal overflow.
-   [ ] All visible controls have real behavior.
-   [ ] Empty, loading, success, and error states are clear.
-   [ ] Keyboard focus is visible.
-   [ ] Reduced-motion preference is respected.

### Performance and privacy tests

-   [ ] Large images do not permanently freeze the UI.
-   [ ] Repeated slider changes do not cause unbounded memory growth.
-   [ ] Stale render results do not overwrite newer settings.
-   [ ] Network inspection confirms images are not uploaded.
-   [ ] Refresh behavior is understood and documented.
-   [ ] Local storage errors are handled gracefully if persistence is
    added.

------------------------------------------------------------------------

## 14. Deployment requirements

The current live application is hosted on GitHub Pages. Preserve that
deployment path unless repository inspection shows it has changed.

Before deployment: 1. Inspect the repository's current GitHub Pages
configuration. 2. Confirm the correct base path for the deployed site.
3. Run the production build. 4. Test the built output locally. 5.
Confirm assets use deployment-safe paths. 6. Do not commit build
artifacts unless the current deployment workflow requires them. 7.
Document the exact deployment process.

Do not change the repository name, domain, or deployment settings
without approval.

------------------------------------------------------------------------

## 15. Definition of done

The redesign is complete only when:

-   The editor matches the approved navy-and-gold creative-studio
    direction.
-   The header, left toolbar, central canvas, right inspector, and
    bottom status/actions are implemented.
-   Existing working functionality remains available.
-   The app works at desktop, tablet, and mobile sizes.
-   Image processing remains local.
-   Exported results are valid and visually consistent.
-   No visible control is fake or inert.
-   The production build succeeds.
-   GitHub Pages deployment remains functional.
-   The final report lists what changed and what remains incomplete.

------------------------------------------------------------------------

## 16. Final execution prompt for Claude

Work through this brief in the existing ASCII Studio repository.

**Start by inspecting the project. Do not immediately replace files or
generate a new app.** Identify the existing stack, rendering engine,
current features, and deployment configuration. Run the current
application and establish a baseline.

Then implement the approved redesign using the Digital Takhleeq-inspired
navy-and-gold palette:

-   Deep navy `#0B1020`
-   Brand gold `#D4AF37`
-   Cream white `#F7F5EF`
-   Slate `#64748B`

Preserve the approved layout: - Header with project title, undo/redo
where supported, save, and export. - Left vertical toolbar. - Large
central ASCII preview with Preview / Code and zoom controls. - Right
Render Settings inspector. - Bottom status and quick-export bar.

Keep the hybrid aesthetic: modern creative software with restrained
terminal-inspired details. The canvas must remain the visual focus.

Preserve all existing working functionality. Reuse the current rendering
engine and adapt it behind a cleaner UI. Do not migrate frameworks or
add dependencies unless inspection justifies it. Keep image processing
local and private.

Implement the core redesign first, then add the highest-value
improvements in manageable stages. Test every existing feature and every
export format. Make the interface responsive and accessible. Keep GitHub
Pages deployment working.

At the end, provide: 1. A summary of the architecture found. 2. A list
of files created, modified, and removed (avoid removals unless
necessary). 3. A list of existing features preserved. 4. A list of new
features implemented. 5. Build and test results. 6. Known limitations
and unfinished work. 7. Exact local run and deployment commands.

**Do not claim completion for anything that has not been implemented and
tested.**
