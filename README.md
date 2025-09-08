# Employee Clearance System (Static Prototype)

This folder contains a static prototype of your Employee Clearance System.

## Files
- `index.html` – Login page (renamed from `base.html`)
- `dpt_approver.html` – Department Approver dashboard
- `employee_self_declaration.html` – Employee self-declaration page
- `css/style.css` – Placeholder for shared styles
- `js/script.js` – Simple client-side redirect based on the selected role

## Run locally (no backend):
1. Open `index.html` by double‑clicking it, **or**
2. Run a local web server in this folder:
   ```bash
   # Python 3
   python -m http.server 8000
   # or on Windows:
   py -m http.server 8000
   ```
   Then open: http://localhost:8000

## Git & GitHub Pages
Initialize a repo in this folder and push to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/employee-clearance-system.git
git push -u origin main
```
Enable GitHub Pages: Settings → Pages → Branch: `main`, Folder: `/root`. Save.
Your site will be published at: https://your-username.github.io/employee-clearance-system/
