export interface VacancyFullDescription {
  about: string;
  responsibilities: string[];
  requirements: string[];
  weOffer: string[];
}

export interface Vacancy {
  id: string;
  title: string;
  category: string;
  location: string;
  shortDescription: string;
  fullDescription: VacancyFullDescription;
  postedAt: string;
}
