# Capstone Backend Documentation
## What Is This Project?

This is a **REST API backend** — a server that receives requests, talks to a database, and sends back data. There is no frontend (no website or UI) yet. You interact with it using a tool called **Bruno**.

---

## Tech Stack

| Tool | What It Does |
|---|---|
| **Python** | The programming language everything is written in |
| **Flask** | A lightweight Python framework for building web servers |
| **PostgreSQL** | The database where data is stored |
| **psycopg2** | The Python library that lets Flask talk to PostgreSQL |
| **python-dotenv** | Loads secret config values (like passwords) from a `.env` file |
| **Bruno** | A desktop app used to manually send requests and test the API |

---

## Project File Structure

```
capstone/
├── app.py            # The main server file — defines all API routes
├── database.py       # Handles connecting to PostgreSQL and creating tables
├── requirements.txt  # Lists all Python packages this project needs
├── .env              # Stores secret config values (DB credentials) — never share this
├── .gitignore        # Tells Git which files to ignore (like .env and venv)
└── product/          # Bruno collection folder for testing the product endpoints
    ├── opencollection.yml   # Bruno collection config
    └── add.yml              # Bruno request for the "add product" endpoint
```

---

## How the Server Starts

When you run `python app.py`, two things happen:

1. `database.init_db()` is called — this connects to PostgreSQL and creates the `product` table if it doesn't exist yet.
2. Flask starts a local web server at `http://127.0.0.1:5000`.

---

## The Database (`database.py`)

This file has two jobs:

### 1. `get_connection()`
Opens a connection to the PostgreSQL database. It reads the credentials (host, port, username, password, etc.) from the `.env` file so those secrets are never hardcoded in the source code.

### 2. `init_db()`
Creates the `product` table the first time the server starts. It uses `CREATE TABLE IF NOT EXISTS`, which means it won't crash or duplicate the table if it already exists.

The `product` table looks like this:

| Column | Type | Description |
|---|---|---|
| `id` | SERIAL (auto-number) | Unique ID, assigned automatically |
| `name` | VARCHAR(100) | Product name, up to 100 characters |
| `price` | DECIMAL | Price (supports decimals like 9.99) |
| `quantity` | INTEGER | How many are in stock |

---

## The `.env` File

This file holds sensitive configuration that should **never** be committed to Git. It looks something like this:

```
DB_HOST=your-database-host
DB_PORT=5432
DB_NAME=your-database-name
DB_USER=your-username
DB_PASSWORD=your-password
DB_SSLMODE=require
```

The `python-dotenv` library reads this file automatically when the server starts. The `.gitignore` file is already set up to exclude `.env` from version control.

---

## API Endpoints (`app.py`)

An **endpoint** is a URL the server listens on. Each one does something different depending on the HTTP method used (GET, POST, PUT, etc.).

---

### `GET /`
**What it does:** Health check — confirms the server is running.

**Request:** No body needed.

**Response:**
```json
{ "message": "server online!" }
```

---

### `GET /get_products`
**What it does:** Fetches all rows from the `product` table and returns them as JSON.

**Request:** No body needed.

**Response example:**
```json
[
  { "id": 1, "name": "surfboard", "price": 50.00, "quantity": 1 }
]
```

> `RealDictCursor` is used here so each row comes back as a dictionary (with column names as keys) instead of a plain tuple.

---

### `POST /add_product`
**What it does:** Inserts a new product into the database.

**Request body (JSON):**
```json
{
  "name": "surfboard",
  "price": 50,
  "quantity": 1
}
```

**Response:**
```json
{ "message": "Product created!" }
```

**Status code:** `201 Created`

> Notice `%s` placeholders in the SQL query. This is required by psycopg2 and also protects against **SQL injection** — a common security vulnerability where malicious input could manipulate your database query.

---

### `PUT /update_product/<id>`
**What it does:** Updates an existing product by its ID.

**URL example:** `/update_product/1` — updates the product with `id = 1`.

**Request body (JSON):**
```json
{
  "name": "longboard",
  "price": 75,
  "quantity": 3
}
```

**Response:**
```json
{ "message": "Product updated!" }
```

**Status code:** `201`

---

## Testing with Bruno

Bruno is a desktop API client (similar to Postman) used to send requests to the server without needing a frontend.

The `product/` folder in this project is a **Bruno collection** — a saved set of requests you can run.

**To test the API:**
1. Make sure the server is running: `python app.py`
2. Open Bruno and load the `product/` folder as a collection
3. Open the `add` request — it's already configured to POST to `/add_product` with a sample JSON body
4. Click **Send** and check the response

You can also create new requests in Bruno for `GET /get_products` and `PUT /update_product/<id>`.

---

## How a Request Flows Through the App

Here's what happens step by step when Bruno sends `POST /add_product`:

```
Bruno sends POST request
        ↓
Flask receives it at /add_product
        ↓
app.py reads the JSON body (name, price, quantity)
        ↓
database.py opens a connection to PostgreSQL
        ↓
SQL INSERT runs, adding the new row
        ↓
Connection is committed and closed
        ↓
Flask returns { "message": "Product created!" } with status 201
        ↓
Bruno displays the response
```

---

## Running the Project Locally

### 1. Install dependencies
```bash
pip install -r requirements.txt
```

### 2. Set up your `.env` file
Create a `.env` file in the project root and fill in your PostgreSQL credentials.

### 3. Start the server
```bash
python app.py
```

You should see:
```
Database ready!
 * Running on http://127.0.0.1:5000
```

### 4. Test with Bruno
Open Bruno, load the `product/` collection, and start sending requests.
