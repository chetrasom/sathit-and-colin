// "use client";

// import { useEffect, useState } from "react";
// import { Sparkles } from "lucide-react";


// interface InvitationHeroCountdownProps {
//   targetDate: string; // e.g., "2027-02-14T17:00:00+07:00"
//   backgroundImageUrl: string;
//   coupleNamesKm?: string;
//   coupleNamesEn?: string;
// }

// const KHMER_DIGITS = ["០", "១", "២", "៣", "៤", "៥", "៦", "៧", "៨", "៩"];

// function padTwo(num: number): string {
//   return String(num).padStart(2, "0");
// }

// function formatDigits(value: string | number, useKhmer: boolean): string {
//   const str = String(value);
//   return useKhmer ? str.replace(/\d/g, (d) => KHMER_DIGITS[Number(d)]) : str;
// }

// function calculateTimeLeft(targetMs: number) {
//   const diff = targetMs - Date.now();
//   if (Number.isNaN(targetMs) || diff <= 0) {
//     return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
//   }
//   const totalSeconds = Math.floor(diff / 1000);
//   return {
//     days: Math.floor(totalSeconds / 86400),
//     hours: Math.floor((totalSeconds % 86400) / 3600),
//     minutes: Math.floor((totalSeconds % 3600) / 60),
//     seconds: totalSeconds % 60,
//     completed: false,
//   };
// }

// export default function InvitationHeroCountdown({
//   targetDate,
//   backgroundImageUrl,
//   coupleNamesKm = "សុភា & អាឡិចសាន់ដឺ",
//   coupleNamesEn = "Sophia & Alexander",
// }: InvitationHeroCountdownProps) {
//   const targetMs = new Date(targetDate).getTime();
//   const [mounted, setMounted] = useState(false);
//   const [timeLeft, setTimeLeft] = useState(() => ({
//     days: 0,
//     hours: 0,
//     minutes: 0,
//     seconds: 0,
//     completed: false,
//   }));

//   useEffect(() => {
//     setMounted(true);
//     setTimeLeft(calculateTimeLeft(targetMs));

//     const timer = window.setInterval(() => {
//       setTimeLeft(calculateTimeLeft(targetMs));
//     }, 1000);

//     return () => window.clearInterval(timer);
//   }, [targetMs]);

//   const isKhmer = lang === "km";

//   const copy = isKhmer
//     ? {
//         invited: "សូមគោរពអញ្ជើញ",
//         couple: coupleNamesKm,
//         heading: "ចំនួនថ្ងៃរាប់ថយក្រោយ",
//         begunTitle: "កម្មវិធីបានចាប់ផ្តើមហើយ",
//         begunSub: "សូមអរគុណចំពោះវត្តមានដ៏ឧត្តុង្គឧត្តមរបស់ភ្ញៀវកិត្តិយសទាំងអស់។",
//         units: [
//           { label: "ថ្ងៃ", value: mounted ? formatDigits(timeLeft.days, true) : "--" },
//           { label: "ម៉ោង", value: mounted ? formatDigits(padTwo(timeLeft.hours), true) : "--" },
//           { label: "នាទី", value: mounted ? formatDigits(padTwo(timeLeft.minutes), true) : "--" },
//           { label: "វិនាទី", value: mounted ? formatDigits(padTwo(timeLeft.seconds), true) : "--" },
//         ],
//       }
//     : {
//         invited: "You Are Cordially Invited",
//         couple: coupleNamesEn,
//         heading: "Countdown to Our Day",
//         begunTitle: "The Celebration Has Begun!",
//         begunSub: "Thank you for celebrating this unforgettable milestone with us.",
//         units: [
//           { label: "Days", value: mounted ? String(timeLeft.days) : "--" },
//           { label: "Hours", value: mounted ? padTwo(timeLeft.hours) : "--" },
//           { label: "Minutes", value: mounted ? padTwo(timeLeft.minutes) : "--" },
//           { label: "Seconds", value: mounted ? padTwo(timeLeft.seconds) : "--" },
//         ],
//       };

//   return (
//     <section className="relative h-[660px] sm:h-[700px] w-full max-w-[430px] overflow-hidden rounded-[2rem] border-[4px] border-[#9D4EDD]/45 bg-[#FAF8FC] shadow-[0_24px_70px_-15px_rgba(59,7,100,0.34)] select-none">
//       {/* Background Photo */}
//       {/* <img
//         src={backgroundImageUrl}
//         alt={copy.couple}
//         className="h-full w-full object-cover object-center"
//       /> */}

//       {/* Background Photo with Mask */}
// <img
//   src={backgroundImageUrl}
//   alt={copy.couple}
//   className="
//     h-full
//     w-full
//     object-cover
//     object-center
//     [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_78%,transparent_100%)]
//     [mask-size:100%_100%]
//     [mask-repeat:no-repeat]
//   "
// />

//       {/* Top Pastel Orchid Mist & Bottom Violet Vignette */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#FAF5FF]/95 via-[#F3E8FF]/65 to-transparent"
//       />
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#1E0B36]/85 via-[#2E1065]/40 to-transparent"
//       />


//       {/* Bottom Countdown Overlay */}
//       <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-6 pt-8 text-center ">
//         <h2
//           className={`hero-khmer-heading-shadow mb-3.5 font-semibold text-[#F0ABFC] ${
//             isKhmer
//               ? "font-khmer-display text-lg sm:text-[21px] tracking-wide"
//               : "font-editorial text-2xl sm:text-[26px] tracking-wide"
//           }`}
//         >
//           {copy.heading}
//         </h2>

//         {mounted && timeLeft.completed ? (
//           <div className="rounded-2xl border border-purple-300/35 bg-[#23142E]/85 px-5 py-4 text-white backdrop-blur-md shadow-lg">
//             <div className="flex items-center justify-center gap-2">
//               <Sparkles className="h-4 w-4 text-fuchsia-300" />
//               <p
//                 className={`font-semibold text-[#F5D0FE] ${
//                   isKhmer ? "font-khmer-display text-base" : "font-editorial text-xl"
//                 }`}
//               >
//                 {copy.begunTitle}
//               </p>
//             </div>
//             <p className="mt-1 text-xs text-purple-100/90">{copy.begunSub}</p>
//           </div>
//         ) : (
//           <div role="timer" aria-live="polite" className="grid grid-cols-4 gap-2 sm:gap-2.5">
//             {copy.units.map((unit) => (
//               <div
//                 key={unit.label}
//                 className="flex flex-col items-center justify-center rounded-2xl border border-purple-200/20 bg-[#23142B]/80 px-1.5 py-3 sm:py-3.5 backdrop-blur-md shadow-[0_8px_20px_rgba(18,7,32,0.45)]"
//               >
//                 <span
//                   className={`font-bold tabular-nums leading-tight text-[#E879F9] ${
//                     isKhmer
//                       ? "font-khmer-display text-2xl sm:text-[28px]"
//                       : "font-editorial text-3xl sm:text-[34px]"
//                   }`}
//                 >
//                   {unit.value}
//                 </span>
//                 <span
//                   className={`mt-1 font-medium text-[#F5E8FA]/90 ${
//                     isKhmer
//                       ? "font-khmer-body text-xs"
//                       : "text-[10px] uppercase tracking-[0.16em]"
//                   }`}
//                 >
//                   {unit.label}
//                 </span>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }



"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";

type Lang = "km" | "en";

interface InvitationHeroCountdownProps {
  targetDate: string; // e.g. "2027-02-14T17:00:00+07:00"
  backgroundImageUrl?: string;
  coupleNamesKm?: string;
  coupleNamesEn?: string;
  lang?: Lang;
}

const KHMER_DIGITS = ["០", "១", "២", "៣", "៤", "៥", "៦", "៧", "៨", "៩"];

const padTwo = (num: number) => String(num).padStart(2, "0");

function formatDigits(value: string | number, useKhmer: boolean): string {
  const str = String(value);
  return useKhmer ? str.replace(/\d/g, (d) => KHMER_DIGITS[Number(d)]) : str;
}

function calculateTimeLeft(targetMs: number, now: number) {
  const diff = targetMs - now;
  if (Number.isNaN(targetMs) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    completed: false,
  };
}

// The clock as an external store: no useEffect, no setState
function subscribe(callback: () => void) {
  const timer = window.setInterval(callback, 1000);
  return () => window.clearInterval(timer);
}
const getSnapshot = () => Math.floor(Date.now() / 1000) * 1000;
const getServerSnapshot = () => null; // the server has no real clock, so it shows "--"

const FADE_MASK =
    "linear-gradient(to_bottom,transparent_0%,black_12%,black_78%,transparent_100%)";

export default function InvitationHeroCountdown({
    targetDate,
    backgroundImageUrl,
    coupleNamesKm = "សុភា & អាឡិចសាន់ដឺ",
    coupleNamesEn = "Sophia & Alexander",
    lang = "km",
}: InvitationHeroCountdownProps) {
    const targetMs = new Date(targetDate).getTime();
    const now = useSyncExternalStore<number | null>(
        subscribe,
        getSnapshot,
        getServerSnapshot
    );
    const mounted = now !== null;
    const timeLeft = calculateTimeLeft(targetMs, now ?? 0);

    const isKhmer = lang === "km";

    const copy = isKhmer
        ? {
            couple: coupleNamesKm,
            heading: "ចំនួនថ្ងៃរាប់ថយក្រោយ",
            begunTitle: "កម្មវិធីបានចាប់ផ្តើមហើយ",
            begunSub: "សូមអរគុណចំពោះវត្តមានដ៏ឧត្តុង្គឧត្តមរបស់ភ្ញៀវកិត្តិយសទាំងអស់។",
            units: [
            { label: "ថ្ងៃ", value: mounted ? formatDigits(timeLeft.days, true) : "--" },
            { label: "ម៉ោង", value: mounted ? formatDigits(padTwo(timeLeft.hours), true) : "--" },
            { label: "នាទី", value: mounted ? formatDigits(padTwo(timeLeft.minutes), true) : "--" },
            { label: "វិនាទី", value: mounted ? formatDigits(padTwo(timeLeft.seconds), true) : "--" },
            ],
        }
        : {
            couple: coupleNamesEn,
            heading: "Countdown to Our Day",
            begunTitle: "The Celebration Has Begun!",
            begunSub: "Thank you for celebrating this unforgettable milestone with us.",
            units: [
            { label: "Days", value: mounted ? String(timeLeft.days) : "--" },
            { label: "Hours", value: mounted ? padTwo(timeLeft.hours) : "--" },
            { label: "Minutes", value: mounted ? padTwo(timeLeft.minutes) : "--" },
            { label: "Seconds", value: mounted ? padTwo(timeLeft.seconds) : "--" },
            ],
        };

    // Khmer uses the template fonts, English uses the serif
    const fontDisplay = isKhmer
        ? "font-(family-name:--tpl-font-primary)"
        : "font-serif";
    const fontBody = isKhmer ? "font-(family-name:--tpl-font-secondary)" : "";

    return (
        <section className="relative h-[calc(169*var(--stage-vw))] w-full overflow-hidden rounded-[2rem] border-4 border-[#9D4EDD]/45 bg-[#FAF8FC] shadow-[0_24px_70px_-15px_rgba(59,7,100,0.34)] select-none">
        {/* Background photo, faded at the top and bottom */}
        {backgroundImageUrl ? (
            <div
            className={`absolute inset-0 [mask-image:${FADE_MASK}] [-webkit-mask-image:${FADE_MASK}]`}
            >
            <Image
                src={backgroundImageUrl}
                alt={copy.couple}
                fill
                sizes="(min-width: 481px) 520px, 100vw"
                draggable={false}
                className="object-cover object-center"
            />
            </div>
        ) : null}

        {/* Top orchid mist and bottom violet vignette */}
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-linear-to-b from-[#FAF5FF]/95 via-[#F3E8FF]/65 to-transparent"
        />
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-linear-to-t from-[#1E0B36]/85 via-[#2E1065]/40 to-transparent"
        />

        {/* Countdown overlay */}
        <div className="absolute inset-x-0 bottom-0 z-10 px-4 pt-8 pb-6 text-center">
            <h2
            className={`khmer-text mb-3.5 font-semibold tracking-wide text-[#F0ABFC] [text-shadow:0_2px_10px_rgba(30,11,54,0.6)] ${fontDisplay} ${
                isKhmer ? "text-lg" : "text-2xl"
            }`}
            >
            {copy.heading}
            </h2>

            {mounted && timeLeft.completed ? (
            <div className="rounded-2xl border border-purple-300/35 bg-[#23142E]/85 px-5 py-4 text-white shadow-lg backdrop-blur-md">
                <div className="flex items-center justify-center gap-2">
                <Sparkles className="h-4 w-4 text-fuchsia-300" />
                <p
                    className={`khmer-text font-semibold text-[#F5D0FE] ${fontDisplay} ${
                    isKhmer ? "text-base" : "text-xl"
                    }`}
                >
                    {copy.begunTitle}
                </p>
                </div>
                <p className={`khmer-text mt-1 text-xs text-purple-100/90 ${fontBody}`}>
                {copy.begunSub}
                </p>
            </div>
            ) : (
            <div role="timer" className="grid grid-cols-4 gap-2">
                {copy.units.map((unit) => (
                <div
                    key={unit.label}
                    className="flex flex-col items-center justify-center rounded-2xl border border-purple-200/20 bg-[#23142B]/80 px-1.5 py-3 shadow-[0_8px_20px_rgba(18,7,32,0.45)] backdrop-blur-md"
                >
                    <span
                    className={`font-bold tabular-nums leading-tight text-[#E879F9] ${fontDisplay} ${
                        isKhmer ? "text-2xl" : "text-3xl"
                    }`}
                    >
                    {unit.value}
                    </span>
                    <span
                    className={`mt-1 font-medium text-[#F5E8FA]/90 ${
                        isKhmer
                        ? `khmer-text text-xs ${fontBody}`
                        : "text-[10px] tracking-[0.16em] uppercase"
                    }`}
                    >
                    {unit.label}
                    </span>
                </div>
                ))}
            </div>
            )}
        </div>
        </section>
    );
}