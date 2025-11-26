# Keycloak Theme Workspace Solution

This repository contains the infrastructure for **Keycloak** customization.

## 📁 Contents

- **Local development** settings
- Custom **themes** for the login UI

---

## 🚀 Getting Started Locally

To run Keycloak locally:

1. **Create a `.env` file** in the root directory with the following content:

   ```env
   KC_DB_URL=jdbc:sqlserver://mssql_db:1433;databaseName=keycloak_local;encrypt=true;trustServerCertificate=true;loginTimeout=60
   KC_DB_USERNAME=sa
   KC_DB_PASSWORD=yourStrong!Password
   KC_DB_SCHEMA=dbo
   KC_HEALTH_ENABLED=false
   KC_METRICS_ENABLED=false
   KC_LOG_LEVEL=DEBUG
   KEYCLOAK_ADMIN=admin
   KEYCLOAK_ADMIN_PASSWORD=admin
   ```

2. **Ensure Docker is installed** and running.

3. **Start the database** using `mg-dev-scripts/mssql`:

   ```powershell
   ./start_mssql.ps1
   ```

4. **Start Keycloak**:

   ```bash
   docker compose up
   ```

5. Open your browser and navigate to [http://localhost:8080](http://localhost:8080)

---

## 🎨 Creating a Custom Login Theme

To create a new Keycloak login theme:

1. Use the existing `DemoLoginTheme` in `/themes` as a reference.

2. Create a new directory under `/themes`, e.g., `/themes/YourCustomTheme`.

3. Inside your theme directory, create a `/login` folder with the following structure:
   - `login.ftl` — the main FreeMarker template
   - A `resources/` folder — will be generated automatically after building the frontend.

4. Build the frontend:
   - Go to the `/login-ui` directory (a standard React project)
   - Run:

     ```bash
     npm run deploy
     ```

     This will build and copy static assets (CSS, JS) to your theme's `resources/` directory.

5. Apply the theme in Keycloak:
   - **Recommended for dev/testing with multiple themes**:
      - Go to: `Clients → <Your Client> → Settings → Login Settings`
      - Set your theme in the **Login Theme** dropdown

   - **Simpler local preview**:
      - Go to: `Realm Settings → Themes`
      - Set your theme in the **Login Theme** dropdown
      - Then visit the `account-console` client and verify the **Home URL** uses your theme.

6. **Live changes**:
   - After editing your React theme, just run `npm run deploy` again.
   - Refresh the browser to view the updates.
