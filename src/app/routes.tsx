import { createBrowserRouter } from "react-router";
import { Dashboard } from "./pages/Dashboard";
import { Transactions } from "./pages/Transactions";
import { Subscriptions } from "./pages/Subscriptions";
import { Transfer } from "./pages/Transfer";
import { Account } from "./pages/Account";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "subscriptions", Component: Subscriptions },
      { path: "transactions", Component: Transactions },
      { path: "transfer", Component: Transfer },
      { path: "account", Component: Account },
    ],
  },
]);