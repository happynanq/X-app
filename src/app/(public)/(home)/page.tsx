import { TWEETS } from "@/shared/data/tweets.data";
import { Tweet } from "./Tweet";
import { TweetForm } from "./TweetForm";

export default function Home() {
  return (
    <div>
      {/* <h1 className="min-h-screen flex justify-center px-4 py-8">Home</h1> */}
      {/* <TweetForm /> */}
      <div className="w-full max-w-xl">
        <h1 className="text-3xl font-bold mb-6">Home</h1>
        <TweetForm/>
        <div className="space-y-6">
        {TWEETS.map(tweet => {
          return (
            <Tweet key={tweet.author} tweet={tweet} />

          )
        })}
        </div>
        {/* {TWEETS.map(tweet => (
					<Tweet
						key={tweet.author}
						tweet={tweet}
					/>
				))} */}
      </div>
    </div>
  );
}
