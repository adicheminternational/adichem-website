type TrustIconProps = {
  icon: "delivery" | "consult" | "support";
};

export function TrustIcon({ icon }: TrustIconProps) {
  if (icon === "delivery") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path
          fill="currentColor"
          d="M6 30h4l3-10h14l4 6h5l2 4h-3a5 5 0 1 1-10 0H19a5 5 0 1 1-10 0H6v-0zm8 4a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm18 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM28 20l3 5h5l-2-5h-6z"
        />
      </svg>
    );
  }

  if (icon === "consult") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path
          fill="currentColor"
          d="M24 6c-7 0-12 4-12 10v4c0 5 3 8 7 10l1 8h8l1-8c4-2 7-5 7-10v-4c0-6-5-10-12-10zm0 4c4.5 0 8 2.6 8 6v4c0 3-2.2 5.2-5.2 6.4L25.5 34h-3l-1.3-7.6C18.2 25.2 16 23 16 20v-4c0-3.4 3.5-6 8-6zm-3 8h6v2h-6v-2zm0 4h6v2h-6v-2z"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="currentColor"
        d="M24 8a14 14 0 0 0-8 25.5V40h5v-4h6v4h5v-6.5A14 14 0 0 0 24 8zm0 4a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm-5 8h10v2H19v-2zm0 4h10v2H19v-2z"
      />
    </svg>
  );
}
