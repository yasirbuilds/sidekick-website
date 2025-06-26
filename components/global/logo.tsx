import Link from "next/link";
import Image from "next/image";

interface LogoProps {
  className?: string;
}

export const Logo = ({ className }: LogoProps) => {
  return (
    <Link href="/">
      <Image
        className={className}
        width={190}
        height={190}
        src="/Images/Logo.svg"
        alt="logo"
      />
    </Link>
  );
};
