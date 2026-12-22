# Live Deployment Guide: Azure + GitHub Actions CI/CD

This guide walks you step-by-step through deploying your **Angular 20** frontend and **.NET 10 Web API** to Microsoft Azure on **Free tiers**, with automatic CI/CD every time you `git push` to `main`.

---

## Architecture Overview (Option A)

| Layer | Azure Service | Pricing Tier | GitHub Actions Workflow |
| :--- | :--- | :--- | :--- |
| **Frontend (Angular)** | Azure Static Web Apps | **Free** | `.github/workflows/deploy-frontend.yml` |
| **Backend (.NET 10 API)** | Azure App Service (Web App) | **Free (F1)** | `.github/workflows/deploy-api.yml` |
| **Phase 2 Database (Later)** | Azure SQL Database | **Free Offer** | EF Core Migrations |

---

## Step 1: Push Your Code to GitHub

1. Create a new repository on [github.com](https://github.com/new) (e.g., `portfolio`). Leave it empty (do not initialize with README).
2. In your local `Portfolio` folder, run:

```powershell
git add .
git commit -m "Initial Angular + .NET 10 portfolio"
git branch -M main
git remote add origin https://github.com/<YOUR-GITHUB-USERNAME>/portfolio.git
git push -u origin main
```

---

## Step 2: Create the .NET 10 Backend on Azure App Service

1. Sign in to [portal.azure.com](https://portal.azure.com).
2. Search for **App Services** → click **+ Create** → **Web App**.
3. Fill in:
   - **Resource Group**: Create new → `rg-portfolio`
   - **Name**: globally unique name, e.g. `labiqa-portfolio-api` (your API URL will be `https://labiqa-portfolio-api.azurewebsites.net`)
   - **Publish**: `Code`
   - **Runtime stack**: `.NET 10 (LTS)` *(or latest .NET 10 Linux/Windows runtime available)*
   - **Operating System**: `Linux`
   - **Region**: Choose one close to you (e.g., `UAE North` or `Central India` or `East US`)
   - **Pricing Plan**: Click **Explore pricing plans** → select **Free F1**
4. Click **Review + create** → **Create**.
5. Once created, open your App Service:
   - Go to **Overview** → click **Download publish profile** (a `.PublishSettings` XML file downloads).
   - Open that file in Notepad and keep the full XML content ready for Step 4.
   - *(If "Download publish profile" is disabled, go to **Settings → Configuration → General settings** and turn **SCM Basic Auth Publishing Credentials** ON, save, then download the publish profile.)*

---

## Step 3: Create the Angular Frontend on Azure Static Web Apps

1. In [portal.azure.com](https://portal.azure.com), search for **Static Web Apps** → click **+ Create**.
2. Fill in:
   - **Resource Group**: select `rg-portfolio`
   - **Name**: `labiqa-portfolio-web`
   - **Plan type**: **Free**
   - **Deployment details / Source**: select **Other** *(we already created a clean custom GitHub Actions workflow for you!)*
3. Click **Review + create** → **Create**.
4. Open your new Static Web App:
   - Copy its **URL** from **Overview** (e.g., `https://calm-ocean-123456.azurestaticapps.net`).
   - Click **Manage deployment token** → copy the token for Step 4.

---

## Step 4: Connect GitHub Actions (Secrets & Variables)

In your GitHub repository, go to **Settings → Secrets and variables → Actions**:

### A. Add 2 **Secrets** (under the **Secrets** tab → *New repository secret*)
1. `AZURE_WEBAPP_PUBLISH_PROFILE` → paste the entire XML content of the `.PublishSettings` file from Step 2.
2. `AZURE_STATIC_WEB_APPS_API_TOKEN` → paste the deployment token from Step 3.

### B. Add 2 **Variables** (under the **Variables** tab → *New repository variable*)
1. `AZURE_WEBAPP_NAME` → your App Service name (e.g., `labiqa-portfolio-api`).
2. `API_BASE_URL` → your full App Service URL with `https://` and no trailing slash (e.g., `https://labiqa-portfolio-api.azurewebsites.net`).

---

## Step 5: Allow Your Live Frontend in API CORS Settings

So browsers allow your Static Web App to call your .NET API:

1. In Azure Portal, open your **App Service** (`labiqa-portfolio-api`).
2. Go to **Settings → Environment variables → App settings → + Add**.
3. Add:
   - **Name**: `Cors__AllowedOrigins__0` *(double underscores on Linux App Service!)*
   - **Value**: your Static Web App URL (e.g., `https://calm-ocean-123456.azurestaticapps.net` — no trailing slash)
4. Click **Apply** and **Confirm** (the App Service will restart).

---

## Step 6: Trigger & Verify Your First Live Deployment

1. In GitHub, open the **Actions** tab.
2. Run **Deploy .NET API to Azure App Service** (click **Run workflow**).
   - Once green, visit `https://<your-api-name>.azurewebsites.net/health` → should return `Healthy`.
   - Visit `https://<your-api-name>.azurewebsites.net/api/portfolio` → should return your portfolio JSON!
3. Run **Deploy Angular Frontend to Azure Static Web Apps** (click **Run workflow**).
   - Once green, visit your Static Web App URL — your portfolio is live!
4. From now on, every `git push` to `main` automatically deploys whichever side (`backend/` or `frontend/`) changed.

---

## Updating Your Content (Phase 1)

- Edit `backend/Portfolio.Api/Data/portfolio.json` (projects, links, skills, services, or set `"showPhone": true` / add `"githubUrl"` / `"avatarUrl"`).
- To update your downloadable CV, replace `backend/Portfolio.Api/wwwroot/files/Labiqa_Siddiqui_CV.pdf`.
- Commit and push to `main` → live site updates automatically in ~1–2 minutes!

---

## Phase 2 Roadmap: SQL Server Database + Admin Panel

Because the backend already uses `IPortfolioRepository`, upgrading later is straightforward:

1. **Provision Database**: Create an **Azure SQL Database** (Free offer) inside `rg-portfolio` and store `ConnectionStrings__DefaultConnection` in App Service Environment Variables.
2. **Add EF Core**: Install `Microsoft.EntityFrameworkCore.SqlServer`, create `PortfolioDbContext`, and implement `SqlPortfolioRepository : IPortfolioRepository`.
3. **Swap 1 Line in `Program.cs`**: Replace `JsonPortfolioRepository` with `SqlPortfolioRepository`.
4. **Secure Admin Endpoints**: Add JWT authentication (`POST /api/auth/login`) and `[Authorize]` CRUD endpoints (`POST`/`PUT`/`DELETE` for projects, skills, experience, certifications, services, and profile).
5. **Add `/admin` in Angular**: Create a lazy-loaded `/admin` route with login + dashboard forms so you can update everything live from your browser.
