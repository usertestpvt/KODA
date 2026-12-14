# KODA — Create Without Limits

**KODA** is a browser-based design studio by **Akshay Technologies**.

## Starter MVP

The downloadable starter currently provides:
- Canvas design workspace
- Add text, rectangles, circles, and image uploads
- Select, move, resize, edit, and delete objects
- Layers, undo, and redo
- Custom canvas dimensions and presets
- Local project save/load through a Flask API
- PNG export

## Run on Windows 11

Extract the KODA starter ZIP, open Command Prompt inside the folder containing `app.py`, then run:

```bat
py -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
py app.py
```

Open http://127.0.0.1:5000

## Project status

This is an early MVP, not a production-ready Canva-scale service. Authentication, cloud storage, collaboration, billing, and production security still need to be implemented.

**Tagline:** CREATE WITHOUT LIMITS.
