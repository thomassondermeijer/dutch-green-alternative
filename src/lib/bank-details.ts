/**
 * The one place our bank details live. Used by the invoice email, the
 * payment-reminder email and the Shipping & Returns page, so customers can
 * check the IBAN on an invoice against the website.
 *
 * The account holder must match the name on the real account: banks run
 * a payee-name check on SEPA transfers and warn the customer on a mismatch.
 */
export const BANK_DETAILS = {
    accountHolder: "Collection Services | Dutch Green Alternative",
    iban: "NL63 ABNA 0403 9468 08",
    bic: "ABNANL2A",
} as const;

// Until this date, invoices and reminders carry a notice that the account
// changed (from GreenResults' Wise account BE63…, December 2026), for
// returning customers who saved the old IBAN in their banking app.
const ACCOUNT_CHANGE_NOTICE_UNTIL = new Date("2027-03-07T00:00:00Z");

const NOTICE: Record<string, { title: string; body: string; checkSite: string }> = {
    de: {
        title: "Neue Bankverbindung",
        body: `Seit Dezember 2026 überweisen Sie bitte auf unser Konto ${BANK_DETAILS.iban}. Haben Sie unsere alte Kontonummer (BE63 …) in Ihrer Banking-App gespeichert? Bitte aktualisieren Sie diese.`,
        checkSite: "Unsere aktuelle Bankverbindung finden Sie jederzeit auf unserer Website unter",
    },
    nl: {
        title: "Nieuw rekeningnummer",
        body: `Sinds december 2026 betaalt u naar ons rekeningnummer ${BANK_DETAILS.iban}. Heeft u ons oude rekeningnummer (BE63 …) opgeslagen in uw bank-app? Pas dit dan aan.`,
        checkSite: "Ons actuele rekeningnummer staat altijd op onze website onder",
    },
    en: {
        title: "New bank account",
        body: `Since December 2026, please pay to our account ${BANK_DETAILS.iban}. Have you saved our old account number (BE63 …) in your banking app? Please update it.`,
        checkSite: "You can always check our current bank details on our website under",
    },
};

const PAGE_TITLE: Record<string, string> = {
    de: "Versand & Rücksendungen",
    nl: "Verzending & Retour",
    en: "Shipping & Returns",
};

/** Email HTML for the "our account changed" notice, or "" once it has expired. */
export function accountChangeNoticeHtml(locale: string, now: Date = new Date()): string {
    if (now >= ACCOUNT_CHANGE_NOTICE_UNTIL) return "";
    const loc = NOTICE[locale] ? locale : "de";
    const n = NOTICE[loc];
    const url = `https://dutchgreenalternative.nl/${loc}/shipping-returns`;
    return `<div style="margin: 0 0 16px; padding: 12px 14px; background-color: #fff7ed; border: 1px solid #fdba74; border-radius: 8px; color: #9a3412; font-size: 14px; line-height: 1.5;">
                <strong>⚠️ ${n.title}</strong><br />
                ${n.body}<br />
                <span style="font-size: 13px;">${n.checkSite} <a href="${url}" style="color: #9a3412;">${PAGE_TITLE[loc]}</a>.</span>
              </div>`;
}
