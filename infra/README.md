# CommuteHub Infrastructure

## Azure Resources Required

- **Azure App Service** (Linux, Node.js 22) — backend API + frontend static files
- **Azure Database for PostgreSQL** (Flexible Server) — with PostGIS extension
- **Azure Cache for Redis** — session caching & real-time presence
- **Azure AD App Registration** — SSO authentication

## Deployment Steps

1. Create Azure resources:
   ```
   az group create --name commutehub -- location westeurope
   az postgres flexible-server create --resource-group commutehub --name commutehub-db
   az redis create --resource-group commutehub --name commutehub-cache
   az webapp create --resource-group commutehub --plan commutehub-plan --name commutehub-app --runtime "NODE:22-lts"
   ```

2. Configure Azure AD app registration (single-page app, redirect URI to frontend URL)

3. Set environment variables:
   ```
   az webapp config appsettings set --resource-group commutehub --name commutehub-app \
     --settings DATABASE_URL="postgres://..." \
                REDIS_URL="redis://..." \
                AZURE_AD_CLIENT_ID="..." \
                AZURE_AD_TENANT_ID="..." \
                CORS_ORIGIN="https://commutehub-app.azurewebsites.net"
   ```

4. Deploy via GitHub Actions (see `.github/workflows/ci.yml`)

## Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port (default: 3001) |
| `DATABASE_URL` | PostgreSQL connection string |
| `REDIS_URL` | Redis connection string |
| `AZURE_AD_CLIENT_ID` | Azure AD app client ID |
| `AZURE_AD_TENANT_ID` | Azure AD tenant ID |
| `AZURE_AD_CLIENT_SECRET` | Azure AD client secret |
| `CORS_ORIGIN` | Allowed CORS origin (frontend URL) |
| `MS_GRAPH_TOKEN` | MS Graph API token for Teams integration |
