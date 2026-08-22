import Image from "next/image";

export default function SectionDivider({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/divider.png"
      alt=""
      width={320}
      height={48}
      className={`divider ${className}`}
    />
  );
}
