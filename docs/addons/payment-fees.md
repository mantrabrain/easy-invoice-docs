---
title: Payment Fees & Card Surcharges (Pro addon)
description: Add a fixed fee to a card payment, per gateway and per currency, without touching the invoice total. Credit cards only if you choose, every fee recorded.
---

<div class="doc-pro-callout" role="note">
  <span class="doc-pro-pill">Pro · Personal tier (free with Pro)</span>
  <span>Included with every Easy Invoice Pro licence. <a href="https://matrixaddons.com/plugins/easy-invoice/#pricing" target="_blank" rel="noopener">Get Easy Invoice Pro →</a></span>
</div>

# Payment Fees & Card Surcharges

Card processing costs money, and on larger invoices it is a real number. This addon adds a fee when a payment is taken — per gateway, per currency, and optionally only on credit cards — while leaving the invoice itself alone.

::: warning Check the law where you trade first
Surcharging a card payment is restricted in some countries and banned outright in others, and card networks impose their own rules and caps on top. Read the warning on the settings screen, and check your own position, before you switch this on.
:::

## What you get

- **A fixed fee per gateway.** One rule per gateway; the first rule naming a gateway is the one that applies.
- **Credit cards only, if you want.** Stripe reports the card's funding type from the card itself, not from anything the browser claims. A **debit or prepaid card is never surcharged**, and neither is a card whose type cannot be established.
- **Per-currency amounts.** A surcharge is an amount, not a percentage, so each currency gets its own line. An invoice in a currency with no line carries no fee.
- **An optional percentage ceiling**, so a flat fee stays inside a card network's cap on small invoices.
- **The invoice total is untouched.** The fee is charged on top and recorded against the payment, so every PDF, report and export still says what the client agreed to.
- **Every decision is recorded** — the fee charged and the label it carried, or the reason no fee applied — so a payment reviewed weeks later explains itself.

## Requirements

- Easy Invoice **2.4.11 or newer** (the addon will not appear on older versions)
- Easy Invoice Pro **2.3.7 or newer**
- A gateway that reports card funding type, if you want credit-only rules. Gateways that don't will say so on the settings screen, because a credit-only rule there would never charge anything.

## Enabling

1. Open **Easy Invoice → Addons** and activate **Payment Fees & Card Surcharges**
2. Open **Easy Invoice → Payment Fees**
3. Read the notice at the top, then switch on **Charge payment fees**
4. **Add a rule** for a gateway and set:
   - **Applies to** — *Credit cards only*, or *Every payment through this gateway (including debit)*
   - **Amount per currency** — one line per currency you invoice in
   - **Percentage ceiling (optional)** — the most the fee may be, as a percentage of the invoice

With **Charge payment fees** off, no rule applies and every gateway charges the invoice balance exactly as before. That is the safe position to return to at any time.

## What the payer sees

The fee and its label are shown **before the payment is confirmed**, and the payer confirms the new total themselves. Nobody is charged a surcharge they were not shown.

## What gets recorded

On every payment, whichever way it went:

- the fee charged and the label it carried, or
- the reason no fee was charged — rule off, no amount for that currency, a debit or prepaid card, a card type that could not be established, or the percentage ceiling reducing it to nothing

Those reasons are written to the payment record and the audit log, which is what makes a surcharge defensible months later rather than a mystery line on a statement.

## Notes and limits

- The fee is **charged on top** of the invoice balance; it never changes the invoice total, line items or tax.
- A card Stripe cannot identify is treated the same as a debit card: **no credit-only fee**, and the reason is recorded.
- A rule with no amount for the invoice's currency charges nothing. This is deliberate — a missing line should not silently fall back to another currency's number.

## Related

- [Payment gateways](/payment-settings) — enabling and configuring the gateways a rule can target
- [Smart Reminders & Late Fees](/addons/smart-reminders) — charges for *late* payment, which is a different thing from a *card* fee
- [Partial Payments & Deposits](/addons/partial-payments)
