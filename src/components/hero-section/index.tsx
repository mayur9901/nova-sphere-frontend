// shadcn-ui components
import { Button } from "../ui/button";

// utils
import { pageRoutes } from "@/utils/constants/routes";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section>
      <div className="container mx-auto p-4">
        <div className="mx-auto w-full max-w-xl text-center">
          <h2 className="text-balance text-4xl font-bold leading-[1.08] tracking-tight text-slate-950 sm:text-6xl lg:text-[4.25rem]">
            Make room for{" "}
            <span className="bg-linear-to-r from-green-600 to-green-500 bg-clip-text text-transparent">
              better conversations.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-pretty text-lg leading-8 text-slate-600 lg:mx-0">
            The people you love, the moments you want to share, and the little
            things that make a conversation feel like yours — all in one place.
          </p>

          <div className="flex gap-4 mt-8 justify-center max-sm:flex-col max-sm:items-center">
            <Button className="bg-green-600 text-white hover:bg-green-700 p-6 shadow-xl max-sm:p-3">
              <Link href={pageRoutes.auth.signup}>Start chatting for free</Link>
            </Button>
            <Button className="bg-green-600 text-white hover:bg-green-700 p-6 shadow-xl max-sm:p-3">
              <Link href={pageRoutes.auth.login}>
                I already have an account
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
