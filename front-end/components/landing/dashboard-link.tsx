"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import { useEffect, useRef } from "react";

import { loaderSeen } from "@/lib/loading/moment";
import { wipeFrom } from "@/lib/gsap/page-wipe";

type Props = Pick<ComponentProps<typeof Link>, "href" | "className" | "children">;

/** Give repeat dashboard visits a branded, origin-aware opening after the first-load sequence. */
export function DashboardLink({ href, className, children }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const busy = useRef(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    busy.current = false;
    if (timeout.current) clearTimeout(timeout.current);
    timeout.current = null;
  }, [pathname]);

  useEffect(
    () => () => {
      if (timeout.current) clearTimeout(timeout.current);
    },
    [],
  );

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !loaderSeen()
    ) {
      return;
    }

    event.preventDefault();
    if (busy.current) return;
    busy.current = true;
    timeout.current = setTimeout(() => {
      busy.current = false;
      timeout.current = null;
    }, 6500);

    const origin = event.currentTarget.getBoundingClientRect();
    wipeFrom(origin, "Your dashboard", "sage", () => router.push(href.toString()));
  }

  return (
    <Link href={href} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}
