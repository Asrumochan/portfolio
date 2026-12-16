import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "../../utils/cn";

type Variant = "primary" | "ghost";

type BaseProps = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
  icon?: ReactNode;
};

type LinkButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonProps = LinkButtonProps | NativeButtonProps;

function Button({
  children,
  className,
  variant = "primary",
  icon,
  ...rest
}: ButtonProps) {
  const classes = cn("btn", `btn-${variant}`, className);

  const content = (
    <>
      <span className="btn-bg" aria-hidden="true" />
      <span className="btn-label">{children}</span>
      {icon ? (
        <span className="btn-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
    </>
  );

  if ("href" in rest && typeof rest.href === "string") {
    return (
      <a {...rest} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button {...rest} className={classes}>
      {content}
    </button>
  );
}

export default Button;
