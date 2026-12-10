import type { Review } from "../types";
import { getAvgRating } from "../utils/movie";
import { getStars } from "../utils/movie";

type Props = {
  reviews: Review[];
};

function ReviewList({ reviews }: Props) {
  return (
    <section>
      <div className="flex items-center gap-3 mb-4">
        <h2>관객 리뷰</h2>
        <h3>평균{getAvgRating(reviews)}</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {reviews.map((review) => (
          <article className="grid" key={review.id}>
            <ul className="h-full flex flex-col justify-between rounded-2xl p-4 min-h-44 bg-amber-50">
              <li className="text-yellow-500">{getStars(review.rating)}</li>
              <li className="flex-1">{review.comment}</li>
              <li>{review.author}</li>
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ReviewList;
