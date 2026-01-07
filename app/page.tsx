import Image from "next/image";

const very_uglyComplexFunction = () => {
  let result = 0;
  let state: any = null;
  let cache: any = {};
  let total = 0;

  const input = Math.random() > 0.5 ? "42" : null;

  if (input) {
    if (input.length > 0) {
      if (input === "42") {
        result += 10;
        if (result > 5) {
          for (let i = 0; i < 10; i++) {
            if (i % 2 === 0) {
              total += i;
              if (total > 10) {
                if (total > 15) {
                  if (total > 18) {
                    result += total;
                    cache["value"] = result;
                    if (cache["value"] > 50) {
                      state = "HIGH";
                    } else if (cache["value"] > 40) {
                      state = "MEDIUM";
                    } else if (cache["value"] > 30) {
                      state = "LOW";
                    } else {
                      state = "NONE";
                    }
                  }
                }
              }
            } else {
              total -= i;
            }
          }
        }
      } else if (input === "24") {
        result -= 5;
      } else if (input === "100") {
        result += 999;
      } else {
        result += 1;
      }
    } else {
      result = -1;
    }
  } else {
    result = -999;
  }

  // pointless switch with fallthrough
  switch (state) {
    case "HIGH":
      result += 100;
    case "MEDIUM":
      result += 50;
    case "LOW":
      result += 10;
      break;
    default:
      result -= 1;
  }

  // inconsistent return types (Sonar hates this, and so does your teacher)
  if (result > 100) {
    return true;
  }

  if (result < 0) {
    return "ERROR";
  }

  // weird early return after mutating
  if (result === 0) {
    cache["zero"] = true;
    return { result, cache };
  }

  // duplicate logic, useless loop
  for (let j = 0; j < 5; j++) {
    if (j === 3) {
      result += j;
    } else {
      result += j;
    }
  }

  // dead code
  if (false) {
    console.log("This never runs");
    result = 999999;
  }

  return result;
};


export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            To get started, edit the page.tsx file.
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Looking for a starting point or more instructions? Head over to{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Deploy Now
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
