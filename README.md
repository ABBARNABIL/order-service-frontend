# Order Service Frontend

A lightweight React (Vite) operations workspace for the [Order Service backend](https://github.com/ABBARNABIL/order-service-backend). It is used in the [Agentic Code Migration with GitHub Copilot workshop](https://github.com/Philess/ghcp-agentic-modernisation-lab), where it is combined with the backend repository in a single GitHub Copilot Project to demonstrate cross-repository context.

## Tech Stack

| Layer    | Technology       |
| -------- | ---------------- |
| UI       | React 18         |
| Tooling  | Vite 5           |
| Tests    | Node test runner |

## Prerequisites

- Node.js 18+ and npm
- A running [Order Service backend](https://github.com/ABBARNABIL/order-service-backend) on `http://localhost:8080`

The included dev container (`.devcontainer/`) provides the required tooling in GitHub Codespaces.

## Running the Frontend

Start the backend first, then:

```pwsh
npm install
npm run dev
```

The UI runs on **http://localhost:5173** and proxies `/api` requests to the backend on port `8080` (see `vite.config.js`). Keeping the API behind this proxy lets the frontend stay identical before and after the backend modernization.

## Debugging in an IDE

Stop any manually started process on port `5173` before launching an IDE configuration.

- **VS Code:** open **Run and Debug**, select **Order Service: Frontend**, and press `F5`.
- **IntelliJ IDEA / WebStorm:** select the **Order Service Frontend** npm run configuration. It requires the JavaScript and TypeScript plugin and a configured Node.js interpreter.

## Features

The single-page workspace keeps all demo data in the backend orders API and adds:

- summary metrics calculated in the browser
- customer or exact order-ID search
- status filtering and date/amount sorting
- inline status updates
- pending-order deletion with confirmation (requires backend support for `DELETE /api/orders/{id}`)
- create-order validation and customer-total lookup
- responsive layouts, native dialog behavior, keyboard focus states, and text-based status indicators

These capabilities are intentionally client-side for the small seeded dataset. No charting, component, state-management, or API-client libraries are added.

## Testing

```pwsh
npm test
npm run build
```

Tests use Node's built-in test runner for search, filtering, sorting, summary calculations, and the order deletion contract.
