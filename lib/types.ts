export type Category = "Graduate Trainee" | "Jobs" | "Scholarships" | "Skills" | "Learning";
export type Opportunity = {
  id: string; title: string; organization: string; category: Category; location: string;
  type: string; deadline: string; description: string; link: string; featured?: boolean;
  tag: string; createdAt: string; image?: string; attachmentName?: string;
};
