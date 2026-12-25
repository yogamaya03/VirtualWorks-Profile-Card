# Profile Card Generator

A simple web application that allows users to create a profile card by entering their name, bio, and image URL. It uses a Flask backend to validate user input and JavaScript to display the generated profile card.

## Screenshots

### Valid Profile Card
![Valid Profile](Screenshots/valid-profile.png)

### Invalid Input
![Invalid Input](Screenshots/invalid-profile.png)

### Safe HTML Rendering
![Safe HTML Rendering](Screenshots/safe-rendering.png)

### Automated Test Results
![Test Results](Screenshots/test-results.png)

## Built With

- Python
- Flask
- HTML
- CSS
- JavaScript (Fetch API)

## Features

- Create a profile card using a name, bio, and image URL.
- Send profile data to the Flask backend using POST requests.
- Validate required fields and character limits.
- Accept only HTTPS image URLs.
- Display clear error messages for invalid inputs.
- Safely display user text using `textContent`.
- Handle special characters and HTML tags as plain text.

## Run It on Your Computer

**Requirements:** Python 3.10 or newer.

### Windows (PowerShell)

```powershell
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python app.py
```

Open this URL in your browser:

`http://127.0.0.1:5000`

## API

| Method | Path | Description |
|---|---|---|
| POST | `/profile` | Validates profile information and returns JSON. |

## How I Tested It

Started the Flask server and ran the following command in another terminal:

```powershell
python check_profile.py
```

**Test Result: 23 passed, 0 failed.**

Tested valid profiles, missing fields, character limits, invalid image URLs, special characters, HTML text, and invalid data types.

## Project Structure

```text
VirtualWorks_Profile_Card/
│
├── app.py
├── requirements.txt
├── check_profile.py
├── test_inputs.json
├── README.md
├── .gitignore
│
├── Screenshots/
│   ├── valid-profile.png
│   ├── invalid-profile.png
│   ├── safe-rendering.png
│   └── test-results.png
│
└── static/
    ├── index.html
    ├── app.js
    └── style.css
```

## What I Learned

- Building backend APIs using Flask.
- Sending JSON data using JavaScript Fetch API.
- Validating user input on the server side.
- Handling HTTP status codes and error responses.
- Safely rendering user-generated content.
- Testing API functionality using Python.

## Credits

Profile image used for testing: [Pravatar](https://i.pravatar.cc/300).

