import {
  Share2,
  Smartphone,
  Link,
  RefreshCcw,
} from "lucide-react";

export default function Features() {
  return (
    <section className="bg-[#7131de] text-white py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 text-center">

          {/* Item 1 */}
          <div className="flex flex-col items-center space-y-4">
            <Share2 size={60} strokeWidth={1.5} />
            <h3 className="text-xl font-semibold">Unlimited Sharing</h3>
            <p className="text-sm opacity-90">
              Never run out of business cards again
            </p>
          </div>

          {/* Item 2 */}
          <div className="flex flex-col items-center space-y-4">
            <Smartphone size={60} strokeWidth={1.5} />
            <h3 className="text-xl font-semibold">No App!</h3>
            <p className="text-sm opacity-90">
              Don’t need an app for TapMo to work
            </p>
          </div>

          {/* Item 3 */}
          <div className="flex flex-col items-center space-y-4">
            <Link size={60} strokeWidth={1.5} />
            <h3 className="text-xl font-semibold">Your Digital Profile</h3>
            <p className="text-sm opacity-90">
              Share your custom profile link instantly
            </p>
          </div>

          {/* Item 4 */}
          <div className="flex flex-col items-center space-y-4">
            <RefreshCcw size={60} strokeWidth={1.5} />
            <h3 className="text-xl font-semibold">Update Your Info</h3>
            <p className="text-sm opacity-90">
              Edit your information anytime
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}