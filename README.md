# Polaroid Booth

**A little moment, made yours.** [Open the live photo booth](https://polaroid.kisahkitadigital.com).

Polaroid Booth is a browser-based photo booth. Pick a frame, take photos with your camera or upload them, then edit and download the finished image. The collection currently contains **59 frames**, including single-photo Polaroids, strips, and multi-photo layouts.

## How it works

```mermaid
flowchart LR
    A[Choose a frame] --> B{Add photos}
    B --> C[Take photos with camera]
    B --> D[Upload from device]
    C --> E[Edit photo]
    D --> E
    E --> F[Add and position text or date]
    E --> G[Apply a filter]
    E --> H[Retake an individual photo]
    F --> I[Download PNG]
    G --> I
    H --> E
```

Each frame defines one or more photo slots. The app fills the slots in order, composites the photos with the frame, and renders a preview. In the editor, text and date can be dragged independently. The final PNG uses the frame asset's original dimensions.

## Screenshots

These screenshots show the mobile interface at 390 × 844 pixels. The sample landscape in the editor is illustrative; it is not a bundled photo or a user upload.

### 1. Frame selection

Browse the collection and choose a frame before taking photos.

<img src="docs/screenshots/01-frame-selection.jpg" width="300" alt="Mobile frame selection screen showing the Polaroid Booth frame collection">

### 2. Camera and upload

Fill each numbered slot using the camera or an image from your device. The camera also offers a timer and camera switching when available.

<img src="docs/screenshots/02-camera.jpg" width="300" alt="Camera screen with a numbered photo slot and upload control">

### 3. Photo editor

Preview the composition and download the finished PNG. The toolbar opens one editing panel at a time.

<img src="docs/screenshots/03-editor.jpg" width="300" alt="Photo editor with the finished Polaroid preview and download button">

### 4. Text

Add a note, choose its style, color, and size, then drag it into place on the photo.

<img src="docs/screenshots/04-text.jpg" width="300" alt="Text editing panel with note, style, color, and size controls">

### 5. Date

Show or hide a selected date and drag it into position.

<img src="docs/screenshots/05-date.jpg" width="300" alt="Date editing panel with visibility toggle and date picker">

### 6. Filters

Choose a filter and adjust its intensity.

<img src="docs/screenshots/06-filter.jpg" width="300" alt="Filter editing panel with filter thumbnails">

### 7. Retake

Select an individual photo to replace it without restarting the whole composition.

<img src="docs/screenshots/07-retake.jpg" width="300" alt="Retake panel showing the captured photo available for replacement">

## Run locally

This is a static HTML, CSS, and JavaScript app. From the repository root, run:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. Camera access requires permission and a secure context such as HTTPS or localhost. Photo composition and export happen in the browser; this project does not include a backend, account system, or checkout.
