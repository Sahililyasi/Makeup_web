export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  client: string;
  location: string;
  slider: {
    before: string;
    after: string;
  } | null;
}
