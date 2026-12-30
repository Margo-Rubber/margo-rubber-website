/**
 * The home page's questions (handover ticket 5, item 5, 29 Dec 2026), shown
 * under the answer block and written into the page's FAQPage code with it.
 * The minimum-order line is the one fix 9 settles on; change it here too if
 * Margo changes it.
 */
export const HOME_FAQS: readonly { q: string; a: string }[] = [
  {
    q: "What is the minimum order quantity?",
    a: "Minimum order 10,000 pieces per part number, per compound. Prototype and first-article lots are quoted separately.",
  },
  {
    q: "Which rubber compounds do you work in?",
    a: "Eight: natural rubber (NR), NBR, EPDM, neoprene, silicone, FKM, AEM and SBR.",
  },
  {
    q: "Do you export rubber parts?",
    a: "Yes. FOB Nhava Sheva is standard. CIF, EXW and DAP are by agreement at quotation stage. The commercial invoice, packing list and certificate of origin travel with every consignment.",
  },
  {
    q: "How long does a quotation take?",
    a: "Quotation takes 48 hours. Production takes three to four weeks.",
  },
];
