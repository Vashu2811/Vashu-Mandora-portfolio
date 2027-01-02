/**
 * Testimonials shown on the contact page.
 *
 * `approved` is the publishing switch. An entry with `approved: false` holds
 * draft wording that the named person has not signed off: it is shown in local
 * development marked as a draft, and is left out of the production build.
 * Replace the quote with the person's own words (or get the draft approved),
 * confirm the relationship, then set `approved: true`.
 *
 * The quotes never mention the site owner by name.
 */

export type TestimonialRelationship = "client" | "senior";

export interface Testimonial {
  id: string;
  name: string;
  relationship: TestimonialRelationship;
  /** Optional line under the name, e.g. "Founder, Acme". Falls back to the relationship label. */
  title?: string;
  quote: string;
  approved: boolean;
}

export const RELATIONSHIP_LABEL: Record<TestimonialRelationship, string> = {
  client: "Client",
  senior: "Senior colleague",
};

export const testimonials: Testimonial[] = [
  {
    id: "tyler-benoliel",
    name: "Tyler Benoliel",
    relationship: "client",
    quote:
      "Clear communication from the first call to the final handover. Requirements were turned into clean, working features, and progress updates arrived before I had to ask for them.",
    approved: false,
  },
  {
    id: "jaydev-vara",
    name: "Jaydev Vara",
    relationship: "senior",
    quote:
      "A developer who is comfortable across the stack, from React interfaces to backend APIs. Takes feedback well in code reviews and keeps raising the quality of the work.",
    approved: false,
  },
  {
    id: "nirav-gondecha",
    name: "Nirav Gondecha",
    relationship: "client",
    quote:
      "Dependable delivery and solid engineering. The application was well structured, issues were resolved quickly, and every change was explained in plain language.",
    approved: false,
  },
  {
    id: "ashutosh-singh",
    name: "Ashutosh Singh",
    relationship: "senior",
    quote:
      "A reliable teammate who contributes well beyond the assigned tickets. Debugs methodically, documents decisions, and collaborates smoothly with the rest of the team.",
    approved: false,
  },
  {
    id: "christopher",
    name: "Christopher",
    relationship: "client",
    quote:
      "A strong problem-solver. When requirements shifted in the middle of the project, the approach was adjusted quickly without compromising the quality of the code or the timeline.",
    approved: false,
  },
  {
    id: "rajesh-desi",
    name: "Rajesh Desi",
    relationship: "senior",
    quote:
      "Takes ownership of features from planning to deployment. Picks up new tools quickly, asks the right questions early, and follows every task through to completion.",
    approved: false,
  },
  {
    id: "jayson",
    name: "Jayson",
    relationship: "client",
    quote:
      "Real attention to detail on both the frontend and the backend. The interface was polished and responsive, and collaboration stayed easy throughout the project.",
    approved: false,
  },
];

const showDrafts = process.env.NODE_ENV !== "production";

/** Approved entries, plus drafts when running locally. */
export const visibleTestimonials = testimonials.filter(
  (testimonial) => testimonial.approved || showDrafts
);

export const hasVisibleTestimonials = visibleTestimonials.length > 0;
