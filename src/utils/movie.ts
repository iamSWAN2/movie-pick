import type { AgeRating, Review } from "../types";

export function getRunTime(runtime: number): string {
  return `${Math.floor(runtime / 60)}시간 ${runtime % 60}분`;
}

export function getAvgRating(reviews: Review[]): number {
  let sum = 0;
  if (reviews.length === 0) return 0;
  for (const review of reviews) sum += review.rating;
  return Number((sum / reviews.length).toFixed(1));
}

export function getAgeRating(ageRating: AgeRating): string {
  switch (ageRating) {
    case "12세":
      return "bg-orange-300 text-white";
    case "15세":
      return "bg-blue-300 text-white";
    case "성인":
      return "bg-red-500 text-white";
    case "전체":
      return "bg-green-400 text-white";
  }
}

export function getStars(rating: number): string {
  const num = Math.round(rating);

  return `${"★".repeat(num)}${"☆".repeat(5 - num)}`;
}
