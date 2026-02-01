# Task: Fix page not working dynamically according to budget page data

## Information Gathered
- Budget page (Leads.tsx) currently fetches transactions and groups by category, but should fetch leads (budgets) and display them as cards.
- Expense page (SalesTeamPage.tsx) expects id as lead._id, but navigation passes category name.
- Navigation from budget page to expense page should use lead._id.
- New Transaction button should find lead by category and navigate to expense page with pre-filled data.

## Plan
- [x] Update Leads.tsx to fetch leads from /api/leads instead of transactions.
- [x] Display leads as budget cards showing name, amount, category.
- [x] On card click, navigate to /dashboard/sales-team/${lead._id}.
- [x] Update handleSave in Leads.tsx for new transaction: find lead by category, navigate to /dashboard/sales-team/${lead._id} with transaction data in state.
- [x] Ensure SalesTeamPage.tsx correctly fetches budget and expenses using lead._id.

## Followup Steps
- [ ] Test navigation from budget page to expense page.
- [ ] Test adding new transaction from budget page opens modal with pre-filled data.
- [ ] Verify budget summary and expenses display correctly.
- [ ] Check editing and deleting transactions work.
