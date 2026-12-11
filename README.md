# Ledger Broker CRM

Back office for a forex broker: one Inbox for every approval with the business rules checked before anyone clicks, a full client view, MT5 accounts, a unified money ledger, the IB network and commission plans, KYC and risk, reports, campaigns and settings. Sample data only. No backend.

Live: https://ledger-crm-pi.vercel.app

## Structure

| Workspace | Screens |
|---|---|
| Overview | Home (Copilot brief, live activity, money flow), Inbox (deposits, withdrawals, IB payouts, KYC, banks, IB applications in one queue) |
| Book | Clients (saved views, bulk actions), Client 360, Trading accounts, Money (one ledger) |
| Partners | IB network (table and tree), Commission plans (cap meter and simulator), Marketing partners |
| Risk | KYC & banks, Risk monitor, Audit trail |
| Grow | Reports, Campaigns, Support |
| Admin | Settings (general and limits, 32 business rules, MT5 servers, groups, team and roles, white-label brands), Setup guide |

Keyboard: `Ctrl K` search, `Ctrl J` Copilot, `N` new, `?` shortcuts. In the Inbox: `J`/`K` move, `A` approve, `R` reject, `X` select.

## Build

The page is built from the numbered parts in `build/`:

```
./build.sh   # writes index.html
```

Open `index.html?demo` to skip the sign-in screen.
