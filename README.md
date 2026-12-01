# Backend Development

Lab experiments, theory coursework, and assignments by **Shivanshu Baunthiyal** (B.Tech CSE, UPES).

[Repository](https://github.com/shiview/BackendDev) · [PBL Project](https://github.com/shiview/cms-blog-devops) · [Theory Combined Notes](Backend%20Theory/Backend-Theory-Combined-README%20%282%29.md)

**Contents:** [Repository Map](#repository-map) · [PBL Assignment](#pbl-assignment) · [Backend Lab](#backend-lab) · [Backend Theory](#backend-theory) · [Live Demos](#live-demos) · [CI & Config](#ci--repository-configuration) · [Technologies](#technologies) · [Run Locally](#run-locally)

---

## Repository Map

```text
BackendDev/
├── README.md                                  # Root repository index (this file)
├── .gitignore                                 # Node.js, IDE, and Python ignore rules
├── .github/workflows/jekyll-docker.yml        # GitHub Actions Jekyll Docker build CI
├── Backend Lab/                               # Practical lab experiments & Dockerized apps
│   ├── Experiment1/                           # HTML5 static site & form (Skincare Hub)
│   ├── Experiment12/nodejs-express-lab/       # Express routing, params, POST & EJS views
│   ├── Experiment12B/                         # Express sessions & cookies
│   ├── Experiment13/mongoose-demo/            # MongoDB connectivity with Mongoose
│   ├── Experiment 13A/                        # Express + Mongoose signup, login & user list
│   ├── Experiment 13B/                        # Todo REST API with JWT authentication
│   ├── Experiment 15A/Experiment 15A/         # Django To-Do web application
│   └── DOCKER/                                # Dockerized Django To-Do application
└── Backend Theory/                            # Lecture tasks, theory notes & assignments
    ├── Backend-Theory-Combined-README (2).md  # Detailed documentation for L03–L08 & Assignment 1
    ├── L03 Setting Up the Backend Environment/                # Tasks 1–8 (Express, EJS, Flask)
    ├── L03 Setting Up the Backend Environment (Express Demo)/ # Standalone Express + EJS demo
    ├── L04 HTTP Requests, DevTools, CURL, Postman, and fetch/ # Tasks 1–5 (Express & Flask APIs)
    ├── L05 RESTful APIs and FastAPI/                          # Task 1 (FastAPI + Pydantic API)
    ├── L06 Managing Server-side Session, Cookie, and State Management/ # Task 1 (Sessions & cookies)
    ├── L07 Web Storage APIs and DevTools/                     # Tasks 1–7 (localStorage & sessionStorage)
    ├── L08 Server-Side Rendering and Templating Engines/      # Tasks 1–5 (EJS & FastAPI + Jinja2)
    ├── assignment1/                           # Notes App (localStorage CRUD)
    └── Assignment2/                           # PostgreSQL as SQL + NoSQL (JSONB)
```

---

## PBL Assignment

- **[CMS Blog with Docker and CI/CD](https://github.com/shiview/cms-blog-devops)** — Blog application built with Express, EJS, and MongoDB, configured with Docker Compose, automated Python route tests, and a GitHub Actions workflow that publishes a Docker Hub image after tests pass.

---

## Backend Lab

| Experiment | What It Covers | Entry / Key Files | Docs & Folder |
|---|---|---|---|
| **Experiment 1** | **Skincare Hub** — semantic HTML5 page, tables, multimedia, interactive elements & form | [`index.html`](Backend%20Lab/Experiment1/index.html) | [Folder](Backend%20Lab/Experiment1) · [README](Backend%20Lab/Experiment1/README.md) · [Live](https://shiview.github.io/BackendDev/Backend%20Lab/Experiment1/) |
| **Experiment 12** | Express routing, query & route parameters, POST requests & EJS views | [`app.js`](Backend%20Lab/Experiment12/nodejs-express-lab/app.js), [`views/`](Backend%20Lab/Experiment12/nodejs-express-lab/views) | [Folder](Backend%20Lab/Experiment12/nodejs-express-lab) · [README](Backend%20Lab/Experiment12/nodejs-express-lab/README.md) |
| **Experiment 12B** | Server-side sessions (`express-session`) and cookies (`cookie-parser`) in Express | [`session-cookie-demo/server.js`](Backend%20Lab/Experiment12B/session-cookie-demo/server.js), [`source/`](Backend%20Lab/Experiment12B/source) | [Folder](Backend%20Lab/Experiment12B) · [README](Backend%20Lab/Experiment12B/README.md) |
| **Experiment 13** | MongoDB connectivity with Mongoose (`dotenv` + `MONGO_URI`) | [`server.js`](Backend%20Lab/Experiment13/mongoose-demo/server.js) | [Folder](Backend%20Lab/Experiment13/mongoose-demo) · [README](Backend%20Lab/Experiment13/mongoose-demo/README.md) |
| **Experiment 13A** | Express and Mongoose user signup, login, and user list (`userdb`) | [`server.js`](Backend%20Lab/Experiment%2013A/server.js) | [Folder](Backend%20Lab/Experiment%2013A) |
| **Experiment 13B** | To-do REST API with user registration, login, `bcryptjs` & JWT middleware | [`server.js`](Backend%20Lab/Experiment%2013B/server.js), [`routes/`](Backend%20Lab/Experiment%2013B/routes), [`models/`](Backend%20Lab/Experiment%2013B/models), [`middleware/`](Backend%20Lab/Experiment%2013B/middleware), [`config/`](Backend%20Lab/Experiment%2013B/config) | [Folder](Backend%20Lab/Experiment%2013B) |
| **Experiment 15A** | Django To-Do web app (create, list, toggle, and delete tasks with SQLite) | [`manage.py`](Backend%20Lab/Experiment%2015A/Experiment%2015A/manage.py), [`todo/`](Backend%20Lab/Experiment%2015A/Experiment%2015A/todo), [`todo_project/`](Backend%20Lab/Experiment%2015A/Experiment%2015A/todo_project) | [Folder](Backend%20Lab/Experiment%2015A/Experiment%2015A) |
| **Docker Assignment** | Containerized Django To-Do app (`python:3.12-slim`) with `Dockerfile` | [`Dockerfile`](Backend%20Lab/DOCKER/Dockerfile), [`requirements.txt`](Backend%20Lab/DOCKER/requirements.txt), [`manage.py`](Backend%20Lab/DOCKER/manage.py) | [Folder](Backend%20Lab/DOCKER) |

---

## Backend Theory

Full lecture-by-lecture notes and endpoint documentation are maintained in the **[Backend Theory Combined README](Backend%20Theory/Backend-Theory-Combined-README%20%282%29.md)**.

### Lectures (L03 – L08)

| Lecture | Topic | Tasks & Links |
|---|---|---|
| [**L03**](Backend%20Theory/L03%20Setting%20Up%20the%20Backend%20Environment) | Setting up the backend environment (Express, EJS, Flask) | [Task 1](Backend%20Theory/L03%20Setting%20Up%20the%20Backend%20Environment/Task1) · [Task 2](Backend%20Theory/L03%20Setting%20Up%20the%20Backend%20Environment/Task2) · [Task 3](Backend%20Theory/L03%20Setting%20Up%20the%20Backend%20Environment/Task3) · [Task 4](Backend%20Theory/L03%20Setting%20Up%20the%20Backend%20Environment/Task4) · [Task 5](Backend%20Theory/L03%20Setting%20Up%20the%20Backend%20Environment/Task5) · [Task 6](Backend%20Theory/L03%20Setting%20Up%20the%20Backend%20Environment/Task6) · [Task 7](Backend%20Theory/L03%20Setting%20Up%20the%20Backend%20Environment/Task7) · [Task 8](Backend%20Theory/L03%20Setting%20Up%20the%20Backend%20Environment/Task8) · [Express Demo](Backend%20Theory/L03%20Setting%20Up%20the%20Backend%20Environment%20%28Express%20Demo%29) |
| [**L04**](Backend%20Theory/L04%20HTTP%20Requests%2C%20DevTools%2C%20CURL%2C%20Postman%2C%20and%20fetch) | HTTP requests, DevTools, cURL, Postman, and Fetch API | [Task 1](Backend%20Theory/L04%20HTTP%20Requests%2C%20DevTools%2C%20CURL%2C%20Postman%2C%20and%20fetch/Task1) · [Task 2](Backend%20Theory/L04%20HTTP%20Requests%2C%20DevTools%2C%20CURL%2C%20Postman%2C%20and%20fetch/Task2) · [Task 3](Backend%20Theory/L04%20HTTP%20Requests%2C%20DevTools%2C%20CURL%2C%20Postman%2C%20and%20fetch/Task3) · [Task 4](Backend%20Theory/L04%20HTTP%20Requests%2C%20DevTools%2C%20CURL%2C%20Postman%2C%20and%20fetch/Task4) · [Task 5](Backend%20Theory/L04%20HTTP%20Requests%2C%20DevTools%2C%20CURL%2C%20Postman%2C%20and%20fetch/Task5) |
| [**L05**](Backend%20Theory/L05%20RESTful%20APIs%20and%20FastAPI) | RESTful APIs with FastAPI & Pydantic | [Task 1](Backend%20Theory/L05%20RESTful%20APIs%20and%20FastAPI/Task1) |
| [**L06**](Backend%20Theory/L06%20Managing%20Server-side%20Session%2C%20Cookie%2C%20and%20State%20Management) | Server-side sessions, cookies, and state management | [Task 1](Backend%20Theory/L06%20Managing%20Server-side%20Session%2C%20Cookie%2C%20and%20State%20Management/Task1) |
| [**L07**](Backend%20Theory/L07%20Web%20Storage%20APIs%20and%20DevTools) | Web Storage APIs (`localStorage`, `sessionStorage`) and DevTools | [Task 1](Backend%20Theory/L07%20Web%20Storage%20APIs%20and%20DevTools/Task1) · [Task 2](Backend%20Theory/L07%20Web%20Storage%20APIs%20and%20DevTools/Task2) · [Task 3](Backend%20Theory/L07%20Web%20Storage%20APIs%20and%20DevTools/Task3) · [Task 4](Backend%20Theory/L07%20Web%20Storage%20APIs%20and%20DevTools/Task4) · [Task 5](Backend%20Theory/L07%20Web%20Storage%20APIs%20and%20DevTools/Task5) · [Task 6](Backend%20Theory/L07%20Web%20Storage%20APIs%20and%20DevTools/Task6) · [Task 7](Backend%20Theory/L07%20Web%20Storage%20APIs%20and%20DevTools/Task7) |
| [**L08**](Backend%20Theory/L08%20Server-Side%20Rendering%20and%20Templating%20Engines) | Server-side rendering with EJS and FastAPI + Jinja2 | [TASK 1](Backend%20Theory/L08%20Server-Side%20Rendering%20and%20Templating%20Engines/TASK1) · [TASK 2](Backend%20Theory/L08%20Server-Side%20Rendering%20and%20Templating%20Engines/TASK2) · [TASK 3](Backend%20Theory/L08%20Server-Side%20Rendering%20and%20Templating%20Engines/TASK3) · [TASK 4](Backend%20Theory/L08%20Server-Side%20Rendering%20and%20Templating%20Engines/TASK4) · [TASK 5](Backend%20Theory/L08%20Server-Side%20Rendering%20and%20Templating%20Engines/TASK5) |

### Theory Assignments

| Assignment | Topic | Contents |
|---|---|---|
| [**Assignment 1**](Backend%20Theory/assignment1) | Browser-based Notes App using `localStorage` | [`index.html`](Backend%20Theory/assignment1/index.html) · [Live Demo](https://shiview.github.io/BackendDev/Backend%20Theory/assignment1/) |
| [**Assignment 2**](Backend%20Theory/Assignment2) | PostgreSQL as SQL + NoSQL: Working with `jsonb` (hybrid relational/document modeling, operators & GIN indexing) | [`Assignment 2 PostgreSQL as SQL + NoSQL.md`](Backend%20Theory/Assignment2/Assignment%202%20PostgreSQL%20as%20SQL%20%2B%20NoSQL.md) · [`590029423_assignment2.md`](Backend%20Theory/Assignment2/590029423_assignment2.md) · [`assignment2_solution.sql`](Backend%20Theory/Assignment2/assignment2_solution.sql) · [`assignment2_viewer.html`](Backend%20Theory/Assignment2/assignment2_viewer.html) |

---

## Live Demos

Static HTML experiments and viewers accessible directly in the browser via GitHub Pages:

| Section | Demo | Link |
|---|---|---|
| Backend Lab | Experiment 1: Skincare Hub | [Open](https://shiview.github.io/BackendDev/Backend%20Lab/Experiment1/) |
| Backend Theory | Assignment 1: Notes App | [Open](https://shiview.github.io/BackendDev/Backend%20Theory/assignment1/) |
| Backend Theory | Assignment 2: PostgreSQL JSONB SQL Viewer | [Open](https://shiview.github.io/BackendDev/Backend%20Theory/Assignment2/assignment2_viewer.html) |
| Backend Theory | L07 Task 1: `localStorage` | [Open](https://shiview.github.io/BackendDev/Backend%20Theory/L07%20Web%20Storage%20APIs%20and%20DevTools/Task1/) |
| Backend Theory | L07 Task 2: `sessionStorage` | [Open](https://shiview.github.io/BackendDev/Backend%20Theory/L07%20Web%20Storage%20APIs%20and%20DevTools/Task2/) |
| Backend Theory | L07 Task 3: JSON with `localStorage` | [Open](https://shiview.github.io/BackendDev/Backend%20Theory/L07%20Web%20Storage%20APIs%20and%20DevTools/Task3/) |
| Backend Theory | L07 Task 4: `JSON.stringify()` & `JSON.parse()` | [Open](https://shiview.github.io/BackendDev/Backend%20Theory/L07%20Web%20Storage%20APIs%20and%20DevTools/Task4/) |
| Backend Theory | L07 Task 5: DevTools verification | [Open](https://shiview.github.io/BackendDev/Backend%20Theory/L07%20Web%20Storage%20APIs%20and%20DevTools/Task5/) |
| Backend Theory | L07 Task 6: Reusable storage helpers | [Open](https://shiview.github.io/BackendDev/Backend%20Theory/L07%20Web%20Storage%20APIs%20and%20DevTools/Task6/) |
| Backend Theory | L07 Task 7: Notes / Todo App | [Open](https://shiview.github.io/BackendDev/Backend%20Theory/L07%20Web%20Storage%20APIs%20and%20DevTools/Task7/) |

---

## CI & Repository Configuration

- [`.github/workflows/jekyll-docker.yml`](.github/workflows/jekyll-docker.yml) — Runs **Jekyll site CI** on `push` and `pull_request` to `main` using the `jekyll/builder:latest` Docker image.
- [`.gitignore`](.gitignore) — Ignores `node_modules/`, IntelliJ/WebStorm metadata (`.idea/`, `*.iml`), and Python virtual environments/bytecode (`venv/`, `__pycache__/`, `*.pyc`, `*.pyo`).

---

## Technologies

- **Languages & Markup:** JavaScript (Node.js), Python, SQL, HTML5, CSS3
- **Frameworks & APIs:** Express, Flask, FastAPI (with Pydantic & Uvicorn), Django
- **Templating:** EJS, Jinja2, Django templates
- **Databases & Storage:** MongoDB (Mongoose), PostgreSQL (`jsonb` & GIN indexes), SQLite, Web Storage (`localStorage`, `sessionStorage`)
- **Auth & State:** `express-session`, `cookie-parser`, JWT (`jsonwebtoken`), `bcryptjs`
- **Tooling & DevOps:** Docker, GitHub Actions, cURL, Postman, Browser DevTools

---

## Run Locally

```bash
git clone https://github.com/shiview/BackendDev.git
cd BackendDev
```

GitHub Pages serves only the static HTML demos; server-side experiments must be run locally from their respective folders.

### Node.js / Express experiments
In any folder containing a `package.json`:
```bash
npm install
node server.js   # or node app.js (check the folder's package.json / README)
```

For MongoDB-backed experiments (ensure MongoDB is running or provide a MongoDB Atlas URI in a local `.env` file, never committed):
- **Experiment 13:** set `MONGO_URI` in `.env`
- **Experiment 13A:** connects to `mongodb://localhost:27017/userdb`
- **Experiment 13B:** set `MONGODB_URI` and `JWT_SECRET` in `.env` (supports `npm start` / `npm run dev`)

### Django (`Experiment 15A` or `Backend Lab/DOCKER`)
```bash
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Flask & FastAPI (`Backend Theory/L03`, `L04`, `L05`, `L08`)
Install the dependencies imported by the task (`flask`, `fastapi`, `uvicorn`, `jinja2`) and run the script as documented in the [Backend Theory Combined README](Backend%20Theory/Backend-Theory-Combined-README%20%282%29.md) (for example, `python app.py` for Flask or `uvicorn main:app --reload` for FastAPI).

### PostgreSQL (`Backend Theory/Assignment2`)
Execute [`assignment2_solution.sql`](Backend%20Theory/Assignment2/assignment2_solution.sql) in a PostgreSQL database (via `psql` or pgAdmin).

### Docker (`Backend Lab/DOCKER`)
```bash
docker build -t django-todo .
docker run --rm -p 8000:8000 django-todo
```
Then open `http://localhost:8000`.
