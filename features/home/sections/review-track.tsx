import { Fragment } from "react";
import { reviewGroups, type MemberReview, type SocialPost } from "./review-content";

const reviewUrl = "https://www.eightsleep.com/it/wall-of-love?filter=five-star-reviews";

export function ReviewTrack() {
  return (
    <div className="flex w-max flex-nowrap lg:items-center">
      {[false, true].map((duplicate) =>
        reviewGroups.map(({ review, posts, postWidthClass, cta }) => (
          <Fragment key={review.name + (duplicate ? "-copy" : "")}>
            <div
              className={"mr-4 flex min-h-[330px] shrink-0 flex-col gap-4 max-lg:w-[min(340px,84vw)] " + postWidthClass}
              aria-hidden={duplicate || undefined}
            >
              {posts.map((post) => (
                <SocialPostCard key={post.handle} post={post} />
              ))}
            </div>
            <MemberReviewCard
              review={review}
              mobileCta={duplicate ? cta.mobileLoop : cta.mobile}
              desktopCta={duplicate ? cta.desktopLoop : cta.desktop}
              duplicate={duplicate}
            />
          </Fragment>
        )),
      )}
    </div>
  );
}

function MemberReviewCard({
  review,
  mobileCta,
  desktopCta,
  duplicate,
}: {
  review: MemberReview;
  mobileCta: number;
  desktopCta: number;
  duplicate: boolean;
}) {
  const linkClass = "w-full text-[14px] font-bold leading-[16px] tracking-[0.14px] text-[#696765] underline";
  return (
    <figure
      className="relative m-0 mr-4 flex shrink-0 gap-2 rounded-[24px] bg-white p-2 max-lg:w-[min(340px,84vw)] max-lg:flex-col lg:h-[330px] lg:w-[648px] lg:items-center"
      aria-hidden={duplicate || undefined}
    >
      <figcaption className="relative flex flex-col items-start justify-end overflow-hidden rounded-[16px] p-4 max-lg:aspect-video max-lg:w-full lg:h-full lg:flex-1">
        <picture className="absolute inset-0 [&>img]:h-full [&>img]:w-full">
          <source media="(min-width: 1024px)" type="image/avif" srcSet={"/eight-sleep/" + review.wideAvif} />
          <source type="image/avif" srcSet={"/eight-sleep/" + review.mobileAvif} />
          <img
            className="Img_img__1JKI7 object-cover"
            src={"/eight-sleep/" + review.image}
            alt={review.alt}
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-transparent from-[50%] to-black/50" />
        <div className="relative flex w-full flex-col items-start text-white">
          <span className="text-[18px] font-bold leading-[1.4]">{review.name}</span>
          <span className="text-[14px] leading-[1.4]">{review.label}</span>
        </div>
      </figcaption>
      <div className="flex flex-1 flex-col items-center gap-1 rounded-[16px] p-4 max-lg:w-full lg:h-full">
        <blockquote className="m-0 w-full font-bethany tracking-[0.18px] text-[#151514] max-lg:text-[16px] max-lg:leading-[24px] lg:flex-1 lg:text-[22px] lg:leading-[32px]">
          {review.quote}
        </blockquote>
        <a
          className={linkClass + " mt-auto lg:hidden"}
          href={reviewUrl}
          tabIndex={duplicate ? -1 : undefined}
          data-cta={"home_reviews_" + mobileCta}
        >
          Leggi di più
        </a>
        <a
          className={linkClass + " hidden lg:block"}
          href={reviewUrl}
          tabIndex={duplicate ? -1 : undefined}
          data-cta={"home_reviews_" + desktopCta}
        >
          Leggi di più
        </a>
      </div>
    </figure>
  );
}

function SocialPostCard({ post }: { post: SocialPost }) {
  return (
    <article className="flex w-full grow flex-col gap-[10.5px] rounded-[20px] bg-[#F4F4F4] p-[17.5px]">
      <div className="flex flex-col gap-[7px]">
        <div className="relative flex items-center gap-[5.6px]">
          <span className="size-[42px] shrink-0 overflow-hidden rounded-full bg-[#D9D9D9]">
            <img
              src={"/eight-sleep/" + post.image}
              alt=""
              width={42}
              height={42}
              loading="lazy"
              className="size-full object-cover"
            />
          </span>
          <div className="flex min-w-0 flex-col gap-[2px]">
            <div className="flex items-center gap-[3.5px]">
              <span className="truncate text-[11.2px] font-bold tracking-[-0.336px] text-black">{post.name}</span>
              {post.verified && <VerifiedIcon />}
            </div>
            <span className="truncate text-[11.2px] tracking-[-0.336px] text-[#8E8E8E]">{post.handle}</span>
          </div>
          {post.threads ? <ThreadsIcon /> : <XIcon />}
        </div>
        <p lang="en" className="m-0 w-full whitespace-pre-line text-[15px] leading-[1.3] text-black">
          {post.message.split(/(@[A-Za-z0-9_]+)/).map((part, index) =>
            part.startsWith("@") ? (
              <span className="text-[#1862FF]" key={index}>
                {part}
              </span>
            ) : (
              part
            ),
          )}
        </p>
      </div>
      <span className="text-[9.1px] font-medium tracking-[-0.273px] text-[#8E8E8E]">{post.postedAt}</span>
    </article>
  );
}

function VerifiedIcon() {
  return (
    <svg
      viewBox="0 0 12 13"
      fill="none"
      aria-hidden="true"
      className="size-[11.2px] shrink-0"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M11.8328 6.78451C11.8328 7.17703 11.7387 7.54104 11.5506 7.87435C11.3625 8.20766 11.1109 8.46861 10.7937 8.65062C10.8025 8.70982 10.8069 8.80192 10.8069 8.92691C10.8069 9.52117 10.6078 10.0255 10.2141 10.4422C9.81812 10.861 9.34125 11.0693 8.78344 11.0693C8.53406 11.0693 8.29562 11.0233 8.07031 10.9312C7.89531 11.2908 7.64375 11.5802 7.31344 11.8017C6.98531 12.0254 6.62437 12.135 6.23281 12.135C5.8325 12.135 5.46937 12.0276 5.14562 11.8083C4.81969 11.5912 4.57031 11.2996 4.39531 10.9312C4.17 11.0233 3.93375 11.0693 3.68219 11.0693C3.12437 11.0693 2.64531 10.861 2.245 10.4422C1.84469 10.0255 1.64562 9.51898 1.64562 8.92691C1.64562 8.86113 1.65437 8.76903 1.66969 8.65062C1.3525 8.46642 1.10094 8.20766 0.912812 7.87435C0.726875 7.54104 0.632812 7.17703 0.632812 6.78451C0.632812 6.36787 0.737812 5.98413 0.945625 5.63766C1.15344 5.29119 1.43344 5.03463 1.78344 4.86798C1.69156 4.61799 1.64562 4.36582 1.64562 4.11583C1.64562 3.52377 1.84469 3.01722 2.245 2.60058C2.64531 2.18394 3.12437 1.97343 3.68219 1.97343C3.93156 1.97343 4.17 2.01948 4.39531 2.11158C4.57031 1.75196 4.82187 1.4625 5.15219 1.24103C5.48031 1.01955 5.84125 0.907715 6.23281 0.907715C6.62437 0.907715 6.98531 1.01955 7.31344 1.23883C7.64156 1.46031 7.89531 1.74976 8.07031 2.10939C8.29562 2.01729 8.53187 1.97124 8.78344 1.97124C9.34125 1.97124 9.81812 2.17956 10.2141 2.59839C10.61 3.01722 10.8069 3.52157 10.8069 4.11364C10.8069 4.38994 10.7653 4.63992 10.6822 4.86578C11.0322 5.03244 11.3122 5.289 11.52 5.63547C11.7278 5.98413 11.8328 6.36787 11.8328 6.78451ZM5.99437 8.47519L8.30656 5.00393C8.36562 4.91183 8.38312 4.81096 8.36344 4.70351C8.34156 4.59606 8.28687 4.51054 8.195 4.45353C8.10312 4.39432 8.0025 4.37459 7.89531 4.38994C7.78594 4.40748 7.69844 4.46011 7.63281 4.55221L5.59625 7.62218L4.65781 6.68364C4.57469 6.60032 4.47844 6.56084 4.37125 6.56523C4.26187 6.56962 4.16781 6.60909 4.08469 6.68364C4.01031 6.7582 3.97312 6.85249 3.97312 6.96652C3.97312 7.07835 4.01031 7.17265 4.08469 7.24939L5.37312 8.54097L5.43656 8.59141C5.51094 8.64184 5.5875 8.66597 5.66187 8.66597C5.80844 8.66377 5.92 8.60237 5.99437 8.47519Z"
        fill="#5289FE"
      />
    </svg>
  );
}

function ThreadsIcon() {
  return (
    <svg
      viewBox="0 0 192 192"
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      aria-hidden="true"
      focusable="false"
      className="absolute -top-[6px] -right-[3.5px] size-[18px] text-black"
    >
      <path
        fill="currentColor"
        d="M141.537 88.9883C140.71 88.5919 139.87 88.2104 139.019 87.8451C137.537 60.5382 122.616 44.905 97.5619 44.745C97.4484 44.7443 97.3355 44.7443 97.222 44.7443C82.2364 44.7443 69.7731 51.1409 62.102 62.7807L75.881 72.2328C81.6116 63.5383 90.6052 61.6848 97.2286 61.6848C97.3051 61.6848 97.3819 61.6848 97.4576 61.6855C105.707 61.7381 111.932 64.1366 115.961 68.814C118.893 72.2193 120.854 76.925 121.825 82.8638C114.511 81.6207 106.601 81.2385 98.145 81.7233C74.3247 83.0954 59.0111 96.9879 60.0396 116.292C60.5615 126.084 65.4397 134.508 73.775 140.011C80.8224 144.663 89.899 146.938 99.3323 146.423C111.79 145.74 121.563 140.987 128.381 132.296C133.559 125.696 136.834 117.143 138.28 106.366C144.217 109.949 148.617 114.664 151.047 120.332C155.179 129.967 155.42 145.8 142.501 158.708C131.182 170.016 117.576 174.908 97.0135 175.059C74.2042 174.89 56.9538 167.575 45.7381 153.317C35.2355 139.966 29.8077 120.682 29.6052 96C29.8077 71.3178 35.2355 52.0336 45.7381 38.6827C56.9538 24.4249 74.2039 17.11 97.0132 16.9405C119.988 17.1113 137.539 24.4614 149.184 38.788C154.894 45.8136 159.199 54.6488 162.037 64.9503L178.184 60.6422C174.744 47.9622 169.331 37.0357 161.965 27.974C147.036 9.60668 125.202 0.195148 97.0695 0H96.9569C68.8816 0.19447 47.2921 9.6418 32.7883 28.0793C19.8819 44.4864 13.2244 67.3157 13.0007 95.9325L13 96L13.0007 96.0675C13.2244 124.684 19.8819 147.514 32.7883 163.921C47.2921 182.358 68.8816 191.806 96.9569 192H97.0695C122.03 191.827 139.624 185.292 154.118 170.811C173.081 151.866 172.51 128.119 166.26 113.541C161.776 103.087 153.227 94.5962 141.537 88.9883ZM98.4405 129.507C88.0005 130.095 77.1544 125.409 76.6196 115.372C76.2232 107.93 81.9158 99.626 99.0812 98.6368C101.047 98.5234 102.976 98.468 104.871 98.468C111.106 98.468 116.939 99.0737 122.242 100.233C120.264 124.935 108.662 128.946 98.4405 129.507Z"
      />
    </svg>
  );
}

function XIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      aria-hidden="true"
      focusable="false"
      className="absolute -top-[4px] -right-[3.5px] size-4 text-black"
    >
      <path
        fill="currentColor"
        stroke="none"
        d="M 19.047468 13.535894 L 30.962132 -0.026775 L 28.139732 -0.026775 L 17.789867 11.747093 L 9.529599 -0.026775 L -0 -0.026775 L 12.493866 17.779091 L -0 31.999893 L 2.8224 31.999893 L 13.745067 19.563627 L 22.4704 31.999893 L 32 31.999893 M 3.841067 2.057493 L 8.177067 2.057493 L 28.137602 30.018028 L 23.800533 30.018028"
      />
    </svg>
  );
}
