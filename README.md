# KODA — by Akshay Technologies

A runnable first MVP of the KODA browser-based design studio.

## Features in this starter
- Add and edit text
- Add rectangles and circles
- Upload images
- Select, move, resize and delete objects
- Change selected object colour
- Undo / redo
- Save and load projects through a local Python Flask backend
- Export the canvas as PNG
- Custom canvas dimensions

## Run on Windows 11

1. Install Python 3.11 or newer.
2. Extract this folder.
3. Open Command Prompt inside the `KODA` folder.
4. Run:

```bash
py -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
py app.py
```

5. Open http://127.0.0.1:5000

## Notes
This is the functional foundation, not the complete commercial Canva-scale product.
Projects are stored locally in the `projects` folder. Before public deployment, add authentication,
CSRF protection, upload limits, persistent cloud storage, database migrations, production server
configuration, and permission checks. Do not expose the Flask development server to the public internet.
