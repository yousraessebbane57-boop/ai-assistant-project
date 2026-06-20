# Backend

## Setup

1. Install Python 3.11+.
2. Create a virtual environment:
   `py -m venv .venv`
3. Activate it on Windows:
   `.venv\Scripts\Activate.ps1`
4. Install dependencies:
   `pip install -r requirements.txt`
5. Start the API:
   `python app.py`

The server runs on `http://localhost:5000`.

## Endpoints

- `POST /generate-email`
- `POST /generate-reply`
- `POST /summarize`
- `POST /organize-tasks`
- `POST /translate-correct`

Request body:

```json
{
  "text": "Your prompt here"
}
```
