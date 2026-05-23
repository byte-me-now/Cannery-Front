export interface Vacancy {
  id: string;
  title: string;
  category: string;
  location: string;
  shortDescription: string;
  fullDescription: {
    about: string;
    responsibilities: string[];
    requirements: string[];
    weOffer: string[];
  };
  postedAt: string;
}
