# Labiqa Siddiqui — Full Stack Portfolio (Angular 20 + .NET 10)

Personal developer portfolio showcasing **Home, About, Experience, Projects, Skills, Certifications, and Services**, powered by a **.NET 10 Web API** and **Angular 20** SPA, ready for **Azure CI/CD** and Phase 2 **SQL Server + Admin Panel**.

## Project Structure

```text
Portfolio/
├── backend/
│   ├── Portfolio.slnx
│   └── Portfolio.Api/           # .NET 10 Web API (static JSON via IPortfolioRepository)
├── frontend/
│   └── portfolio-web/           # Angular 20 SPA (Dark/Light theme, standalone components)
├── .github/workflows/           # GitHub Actions CI/CD for Azure App Service & Static Web Apps
└── DEPLOYMENT_AZURE.md          # Beginner step-by-step live deployment guide
```

## Run Locally

Open two terminals in the repository root:

### 1. Start the .NET 10 API (`http://localhost:5153`)
```powershell
dotnet run --project backend/Portfolio.Api
```
Verify:
- Health check: `http://localhost:5153/health`
- Portfolio JSON: `http://localhost:5153/api/portfolio`
- Resume download: `http://localhost:5153/api/portfolio/resume`

### 2. Start the Angular Frontend (`http://localhost:4200`)
```powershell
cd frontend/portfolio-web
npm start
```
Then open `http://localhost:4200` in your browser.

## Deploy to Azure

Follow the step-by-step guide in [DEPLOYMENT_AZURE.md](DEPLOYMENT_AZURE.md).
