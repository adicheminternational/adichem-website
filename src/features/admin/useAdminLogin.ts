import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useIsMobile } from "../../shared/lib/media-query";
import { useAdminAuth } from "./useAdminAuth";
import { useAdminCopy } from "./useAdminCopy";
import type { AdminLoginViewProps } from "./types";

export function useAdminLogin(): AdminLoginViewProps & { isMobile: boolean } {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const auth = useAdminAuth();
  const copy = useAdminCopy();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  return {
    isMobile,
    copy: copy.login,
    email,
    password,
    error,
    submitting,
    configured: auth.configured,
    onEmailChange: setEmail,
    onPasswordChange: setPassword,
    onSubmit: () => {
      void (async () => {
        setSubmitting(true);
        setError(null);
        const message = await auth.signIn(email.trim(), password);
        setSubmitting(false);
        if (message) {
          setError(message);
          return;
        }
        void navigate("/admin/posts", { replace: true });
      })();
    },
  };
}
