export interface Lecture {
  id: string;
  title: string;
  speaker: string;
  institution: string;
  audience: 'students' | 'teachers';
  youtubeId: string;
  imageUrl: string;
}

export interface ShortVideo {
  id: string;
  title: string;
  authors: string;
  youtubeId: string;
  imageUrl: string;
  icon: string;
  color: string;
}

export interface SidebarNewsItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  icon: string;
  bgColor: string;
  textColor: string;
}

export interface Opportunity {
  id: string;
  title: string;
  date: string;
  shortDesc: string;
  fullDesc: string;
  audiences: string[];
  btnText: string;
  btnUrl: string;
}

export interface TimelineEvent {
  id: string;
  title: string;
  date: string;
  shortDesc: string;
  fullDesc: string;
  audience: string;
  step: number;
}

export interface PhotoNewsItem {
  src: string;
  title: string;
  description: string;
}
