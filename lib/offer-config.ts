/**
 * Commercial terms for the Club IT Review.
 * `publicPriceVisible` stays false until the business owner confirms the offer
 * publicly. Flip it to true to show the fee and credit terms on the site.
 */
export type ClubItReviewOffer = {
  name: string
  fee: number
  currency: string
  perLocation: boolean
  includedHours: number
  creditWindowDays: number
  publicPriceVisible: boolean
  deliverables: { title: string; text: string }[]
}

export const clubItReviewOffer: ClubItReviewOffer = {
  name: "Club IT Review",
  fee: 750,
  currency: "USD",
  perLocation: true,
  includedHours: 4,
  creditWindowDays: 30,
  publicPriceVisible: false,
  deliverables: [
    {
      title: "Vendor and escalation sheet",
      text: "One page listing every technology vendor the club depends on, who to call and how to escalate.",
    },
    {
      title: "Documented backup procedure",
      text: "A simple, practiced plan for keeping check-in, payments and communications moving during an outage.",
    },
    {
      title: "Three prioritized recommendations",
      text: "The improvements that matter most, ranked by risk and effort — not a long wish list.",
    },
    {
      title: "Written management handoff",
      text: "A clear summary for the general manager so the plan outlives the meeting.",
    },
  ],
}
