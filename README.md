# internship-and-industry-exposure-dashboard

InternInsight is now arranged as a clean multi-page website with:

- `frontend/` for the React + Vite app
- `backend/` for the Express API
- `backend/data/store.json` for local file persistence

## What changed

- No MongoDB required
- Login is a gimmick demo login
- Any email can log in
- Reviews, comments, users, and applications are saved to a local JSON file
- Public pages are more visual and editorial instead of plain chart pages

## Run the project

Open 2 terminals.

### Terminal 1

```powershell
cd C:\Users\Pranav\Downloads\proj\backend
npm install
npm start
```

Backend:

`http://localhost:5000`

### Terminal 2

```powershell
cd C:\Users\Pranav\Downloads\proj\frontend
npm install
npm run dev
```

Frontend:

`http://localhost:3000`

## Login behavior

- Go to `/login`
- Enter any email
- Enter any password or even random text
- You will be logged in

If that email does not exist yet, the backend creates a local user automatically.

## Where data is saved

Everything is saved here:

`C:\Users\Pranav\Downloads\proj\backend\data\store.json`

That includes:

- users
- reviews
- comments
- applications
