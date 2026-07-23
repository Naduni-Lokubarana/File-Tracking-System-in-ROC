# Modular Project Structure

## Frontend (`src`)
- `api/` API client and authentication headers
- `components/common/` reusable UI components
- `features/` feature-specific components (account, auth, files, requests, reports)
- `pages/` management and employee page containers
- `utils/` formatting and browser session helpers
- `App.jsx` application shell and page selection only

## Backend (`server`)
- `core.js` database connection, authentication middleware, data mappers, schema bootstrap, shared helpers
- `routes/public.routes.js` health and login
- `routes/account.routes.js` profile and password updates
- `routes/dashboard.routes.js` bootstrap and file search
- `routes/file-records.routes.js` file history and pickup-person reports
- `routes/management.routes.js` user and file administration
- `routes/requests.routes.js` request creation and workflow actions
- `index.js` Express application startup and route mounting only
