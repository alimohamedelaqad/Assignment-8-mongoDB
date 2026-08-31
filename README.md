# Assignment 8 — Express.js + MongoDB

Books / Authors / Logs API built with Node.js, Express, and the **native MongoDB driver**
(no Mongoose — the assignment asks for raw collection operations like explicit/capped
collections and indexes, which the native driver exposes directly).

## Project structure

```
assignment8/
├── config/
│   └── db.js                  # MongoClient connection
├── controllers/
│   ├── collectionController.js # Q1-4: explicit/implicit/capped collections + index
│   ├── bookController.js       # Q5,6,8-19: book CRUD, queries, aggregations
│   └── logController.js        # Q7: insert log
├── routes/
│   ├── collectionRoutes.js
│   ├── bookRoutes.js
│   └── logRoutes.js
├── app.js                     # express app + routes
├── server.js                  # entry point (connect DB + listen)
├── bonus.js                   # LeetCode 13 - Roman to Integer
├── mongosh-solutions.txt      # same 19 questions solved in the Mongo Shell
├── .env.example
└── package.json
```

## 1. Tools you need installed

- **Node.js** (v18+) and **npm**
- **MongoDB Community Server** (local) — or a free **MongoDB Atlas** cluster if you don't want to install it locally
- **MongoDB Compass** — GUI to browse your collections/documents visually
- **mongosh** — the Mongo Shell (ships with MongoDB Community Server / Compass) for the `mongosh-solutions.txt` part
- **VS Code**
- **Postman** — to test the Express endpoints and export your collection
- **Git** + **GitHub** account

## 2. Setup

1. Extract the project folder and open it in VS Code.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Make sure MongoDB is running locally (or copy your Atlas connection string).
4. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   If you're on Atlas, replace `MONGO_URI` with your Atlas connection string.
5. Run the server:
   ```bash
   npm run dev
   ```
   You'll see `✅ Connected to MongoDB` and `🚀 Server running on http://localhost:3000`.

## 3. Suggested order to test in Postman

Since several endpoints depend on collections/documents existing first, hit them roughly in this order:
1. `POST /collection/books` (creates the validated collection)
2. `POST /collection/authors`
3. `POST /collection/logs/capped`
4. `POST /collection/books/index`
5. `POST /books`, then `POST /books/batch` (add enough sample books to test the queries meaningfully)
6. `POST /logs` (use a real `_id` from one of your inserted books as `book_id`)
7. Then all the `GET`/`PATCH`/`DELETE` query & aggregation endpoints

Name each Postman request clearly (e.g. "Create Books Collection", "Insert Book Batch"), save with Ctrl+S, then export your collection to attach to your submission email.

## 4. mongosh-solutions.txt

Open `mongosh`, run `use assignment8_db`, then paste the commands from `mongosh-solutions.txt` one at a time (or run the file with `mongosh assignment8_db mongosh-solutions.txt` if your instructor accepts a scripted run). It solves the same 19 questions purely in the shell, as required.

## 5. Bonus

`bonus.js` contains the LeetCode 13 "Roman to Integer" solution as its own file.

## 6. Uploading to GitHub

From inside the `assignment8` folder:

```bash
git init
git add .
git commit -m "Assignment 8 - Express + MongoDB collections, queries, aggregations"
git branch -M main
git remote add origin https://github.com/<your-username>/assignment8.git
git push -u origin main
```

Create the empty repository on github.com first (name it e.g. `assignment8`), then use its URL in the `git remote add` command. `.gitignore` already excludes `node_modules/` and `.env`.

## Notes on a couple of ambiguous spec lines

- Question 15 is written as `DELETE: GET /books/before-year?year=2000` in the PDF — that's contradictory (a DELETE operation with a GET-style URL). I implemented it as an actual `DELETE` request to `/books/before-year?year=2000`, since that matches proper REST semantics for a delete action. Double check with your instructor if they specifically want the HTTP verb `GET` instead.
- Question 8's `PATCH /books/Future` implies the route is `PATCH /books/:title`, with the new year sent in the request body (`{ "year": 2022 }`) — implemented that way here.
