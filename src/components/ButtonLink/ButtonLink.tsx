import Link from "next/link";
import cn from "classnames";

import styles from "./ButtonLink.module.css";

import type { AnchorHTMLAttributes, FC, PropsWithChildren } from "react";

interface ButtonLinkProps
  extends AnchorHTMLAttributes<HTMLAnchorElement>,
    PropsWithChildren {
  href: string;
}

const ButtonLink: FC<ButtonLinkProps> = (props) => {
  const { className, href, children, ...restProps } = props;

  return (
    <Link {...restProps} href={href} className={cn(styles.link, className)}>
      {children}
    </Link>
  );
};

export default ButtonLink;
