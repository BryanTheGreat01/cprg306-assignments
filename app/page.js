import Link from "next/link";

export default function Home() {
 let weeks = [1,2,3,4,5,6,7,8,9,10]
  return (
    <main>
      <h1> CPRG 306: Web Development 2 - Assignments</h1>
      {weeks.map(week => {
        return <Link href={`/week-${week}`} className="text-base text-blue-300 block" key={`week${week}`}>Go to week {week}</Link>
      })}
    </main>
  );
}
