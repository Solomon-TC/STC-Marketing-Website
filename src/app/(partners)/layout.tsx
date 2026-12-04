/**
 * Pages we host for Spotlight businesses that don't have a page of their own
 * we can edit. No STC header, footer, or Meta Pixel: each page wears the
 * business's own branding. Keep these out of the sitemap and site navigation.
 */
export default function PartnersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
