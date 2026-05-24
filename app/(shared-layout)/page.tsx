import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      Hello Home Page

      <Link href="/abc">Go to ABC</Link>
    </div>
  );
}
