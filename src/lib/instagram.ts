export interface InstagramPhoto {
  id: string;
  url: string;
  caption: string;
  date: string;
  location?: string;
  likes: number;
}

export const instagramPhotos: InstagramPhoto[] = [
  // 2026
  {
    id: "15",
    url: "/images/2026.jpeg",
    caption: "The start of our best year yet ✨",
    date: "2026",
    location: "Tiruvannamalai",
    likes: 562,
  },
  // 2025
  {
    id: "14",
    url: "/images/2025.jpeg",
    caption: "Forever looks good on us 💍 ❤️",
    date: "2025",
    location: "Salem",
    likes: 489,
  },
  // 2024
  {
    id: "1",
    url: "/images/2024.jpeg",
    caption: "Diwali Memories",
    date: "2024",
    location: "Tiruvannamalai",
    likes: 124,
  },
  // 2023
  {
    id: "2",
    url: "/images/2023.jpeg",
    caption: "Dinner under the stars 🍷✨ #CoupleGoals",
    date: "2023",
    location: "Kanyakumari",
    likes: 89,
  },
  // 2022
  {
    id: "7",
    url: "/images/2022.jpeg",
    caption: "Outing",
    date: "2022",
    location: "Chennai",
    likes: 142,
  },
  // 2021
  {
    id: "9",
    url: "/images/2021.jpeg",
    caption: "Temple visit",
    date: "2021",
    location: "Tiruvannamalai",
    likes: 95,
  },
  // 2020
  {
    id: "10",
    url: "/images/2020.jpeg",
    caption: "Meet each other",
    date: "May 12, 2020",
    location: "Chennai",
    likes: 312,
  },
  // 2019
  {
    id: "11",
    url: "/images/2019.jpeg",
    caption: "College days",
    date: "2019",
    location: "Namakkal",
    likes: 450,
  },
  // 2018
  {
    id: "12",
    url: "/images/2018.jpeg",
    caption: "College days",
    date: "2018",
    location: "Ooty",
    likes: 180,
  },
  // 2017
  {
    id: "13",
    url: "/images/2017.jpeg",
    caption: "College days",
    date: "2017",
    location: "Kodikanal",
    likes: 88,
  },
];

export async function getInstagramPhotos(): Promise<InstagramPhoto[]> {
  try {
    const response = await fetch("/api/instagram", {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch instagram photos");
    }

    return response.json();
  } catch (error) {
    console.error(
      "Error fetching instagram photos, falling back to static data:",
      error,
    );
    return instagramPhotos;
  }
}
