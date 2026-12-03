import { useEffect, useState } from 'react';
import { domainApi } from '../../api/services';
import { useAuth } from '../../context/AuthContext';
import { TESTIMONIALS as FALLBACK_TESTIMONIALS } from '../../data/siteContent';
import MaterialIcon from '../common/MaterialIcon';

const STARS = [0, 1, 2, 3, 4];

export default function TestimonialsSection() {
  const { isAuthenticated } = useAuth();
  const [testimonials, setTestimonials] = useState([]);
  const [isDatabaseBacked, setIsDatabaseBacked] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [authorRole, setAuthorRole] = useState('');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    domainApi
      .getTestimonials()
      .then((res) => {
        if (!active) return;
        if (Array.isArray(res.data?.testimonials) && res.data.testimonials.length > 0) {
          setTestimonials(
            res.data.testimonials.map((item) => ({
              id: item._id,
              name: item.authorName,
              role: item.authorRole,
              rating: item.rating || 5,
              quote: item.quote.startsWith('"') ? item.quote : `"${item.quote}"`,
              isVerified: item.isVerified,
            }))
          );
          setIsDatabaseBacked(true);
        } else {
          setTestimonials(
            FALLBACK_TESTIMONIALS.map((item, idx) => ({
              id: `fallback-${idx}`,
              name: item.name,
              role: item.role,
              rating: 5,
              quote: item.quote,
              isVerified: false,
            }))
          );
          setIsDatabaseBacked(false);
        }
      })
      .catch(() => {
        if (!active) return;
        setTestimonials(
          FALLBACK_TESTIMONIALS.map((item, idx) => ({
            id: `fallback-${idx}`,
            name: item.name,
            role: item.role,
            rating: 5,
            quote: item.quote,
            isVerified: false,
          }))
        );
        setIsDatabaseBacked(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewError('');
    setSubmitting(true);
    try {
      const res = await domainApi.createTestimonial({
        authorRole,
        rating: Number(rating),
        quote,
      });
      const created = res.data.testimonial;
      setTestimonials((prev) => [
        {
          id: created._id,
          name: created.authorName,
          role: created.authorRole,
          rating: created.rating,
          quote: `"${created.quote}"`,
          isVerified: true,
        },
        ...prev,
      ]);
      setIsDatabaseBacked(true);
      setAuthorRole('');
      setQuote('');
      setRating(5);
      setShowReviewForm(false);
    } catch (err) {
      setReviewError(err.message || 'Unable to submit review.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="testimonials"
      className="py-section-md lg:py-section-lg bg-light-surface-container-lowest"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-royal-blue uppercase tracking-wider">
              Client Feedback
            </span>
            <h2 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-navy text-balance">
              What Our Clients Say
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Client stories illustrating our consultative lending and ethical recovery standards.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm self-start md:self-auto">
            <span className="px-3 py-1 rounded-full bg-gold-soft text-on-gold-soft font-label text-label-sm">
              {isDatabaseBacked ? 'Verified Client Feedback' : 'Featured Client Stories'}
            </span>
            {isAuthenticated && (
              <button
                type="button"
                onClick={() => setShowReviewForm((prev) => !prev)}
                className="px-3.5 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-low font-headline text-label-md text-navy hover:border-royal-blue transition-colors"
              >
                {showReviewForm ? 'Cancel' : 'Share Feedback'}
              </button>
            )}
          </div>
        </div>

        {showReviewForm && isAuthenticated && (
          <form
            onSubmit={handleReviewSubmit}
            className="mb-gutter-xl p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-md"
          >
            <h3 className="font-headline text-title-md text-navy">Submit Verified Client Review</h3>
            {reviewError && (
              <p role="alert" className="font-body text-body-sm text-light-error">
                {reviewError}
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-navy">Role &amp; Service *</span>
                <input
                  type="text"
                  required
                  value={authorRole}
                  onChange={(e) => setAuthorRole(e.target.value)}
                  placeholder="e.g. Business Owner · MSME Loan"
                  className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-navy">Rating</span>
                <select
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                  className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                >
                  <option value={5}>5 Stars</option>
                  <option value={4}>4 Stars</option>
                  <option value={3}>3 Stars</option>
                </select>
              </label>
            </div>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-navy">Your Feedback *</span>
              <textarea
                rows="3"
                required
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="Share your experience with Divine Financial Services..."
                className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
              />
            </label>
            <div>
              <button
                type="submit"
                disabled={submitting}
                className="px-gutter-lg py-2.5 rounded bg-navy text-light-on-primary font-headline text-label-lg hover:bg-royal-blue disabled:opacity-60"
              >
                {submitting ? 'Publishing...' : 'Publish Review'}
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {testimonials.slice(0, 6).map((item) => (
            <article
              key={item.id}
              data-component-id="card-elevated"
              data-component-type="card"
              data-component-variant="elevated"
              className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant"
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <div
                    className="flex items-center gap-0.5 text-gold"
                    aria-label={`${item.rating || 5} out of 5 stars`}
                  >
                    {STARS.slice(0, item.rating || 5).map((starIdx) => (
                      <MaterialIcon
                        key={starIdx}
                        name="star"
                        filled
                        className="text-[18px]"
                      />
                    ))}
                  </div>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {item.isVerified ? 'Verified Client' : 'Client Story'}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface text-pretty">
                  {item.quote}
                </p>
              </div>
              <footer className="pt-gutter-sm border-t border-light-outline-variant">
                <p className="font-headline text-title-md text-navy">{item.name}</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">{item.role}</p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
