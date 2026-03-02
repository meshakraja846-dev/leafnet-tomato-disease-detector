# Specification

## Summary
**Goal:** Build a Tomato Leaf Disease Detection web app ("LeafNet Detector") with a nature-inspired UI, live camera capture, image upload, heuristic-based disease detection in the backend, result display, and detection history.

**Planned changes:**

### Frontend
- Apply a nature/plant-inspired theme: deep green and earthy tones, clean sans-serif typography, card-based layout, subtle leaf/organic texture accents — consistent across all pages
- **Landing page:** App name, short description, two prominent CTA buttons ("Open Camera" and "Upload Image"), hero background image, responsive layout
- **Live Camera mode:** Open device camera via `getUserMedia`, display live video feed, "Capture" button to freeze a still frame as preview, stop stream after capture or on exit, graceful error handling for denied permissions
- **Image Upload mode:** File input accepting JPEG/PNG only, image preview after selection, ability to re-select
- **Analysis flow:** Loading spinner during analysis, result card showing image thumbnail, disease label, confidence score percentage, color-coded indicator (green = Healthy, red/orange = diseased), short disease description, reset/dismiss action
- **Detection History page/section:** List up to 20 past detections (timestamp, label, confidence, color-coded status badge), "Clear History" button, empty state message
- Leaf icon used in header/navbar; hero image on landing page; assets served from `frontend/public/assets/generated`

### Backend (Motoko, single actor in `backend/main.mo`)
- Endpoint accepting image byte array, running deterministic heuristic classification, returning a disease label (Healthy, Early Blight, Late Blight, Leaf Mold, Bacterial Spot) and confidence score percentage
- Store detection history entries (timestamp, label, confidence) in stable memory
- Query function to retrieve past detection records (up to 20)
- Update function to clear all stored history records

**User-visible outcome:** Users can open their camera or upload a tomato leaf image, receive a disease detection result with confidence score and description, and browse or clear their detection history — all within a cohesive green, plant-themed interface.
