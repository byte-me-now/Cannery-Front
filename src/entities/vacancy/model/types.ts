export interface VacancyFullDescription {
  about: string;
  responsibilities: string[];
  requirements: string[];
  weOffer: string[];
}

// TODO поменять employmentType
export interface Vacancy {
  id: number;
  title: string;
  department: string;
  location: string;
  fullDescription: VacancyFullDescription;
  postedAt: string;
  employmentType?: string;
}

export interface VacancyDTO {
  id: number;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  about: string;
  responsibilities: string[];
  requirements: string[];
  offers: string[];
  postedAt: string;
}

export interface Vacancies {
  id: number;
  title: string;
  department: string;
  location: string;
}
