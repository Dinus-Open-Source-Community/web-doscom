"use client";

import { useActionState, useState } from "react";
import { loginAction, registerAction } from "@/lib/auth-actions";
import { initialAuthState } from "@/lib/auth-form";

type AuthFormProps = {
  mode: "login" | "register";
};

const config = {
  login: {
    action: loginAction,
    submit: "Masuk",
    pending: "Memeriksa akun...",
    autoComplete: "current-password",
  },
  register: {
    action: registerAction,
    submit: "Buat akun",
    pending: "Membuat akun...",
    autoComplete: "new-password",
  },
};

export function AuthForm({ mode }: AuthFormProps) {
  const { action, submit, pending: pendingLabel, autoComplete } = config[mode];
  const [state, formAction, pending] = useActionState(action, initialAuthState);

  // Controlled so React's post-action form reset does not wipe what was typed
  // when the action returns an error. The password is deliberately left to reset.
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Namespaced by mode: a preserved previous route can keep both forms in the
  // document, and a shared id would attach two labels to one input.
  const fieldId = (field: string) => `${mode}-${field}`;

  return (
    <form action={formAction} className="auth-form">
      {mode === "register" && (
        <div className="auth-field">
          <label htmlFor={fieldId("name")}>Nama lengkap</label>
          <input
            id={fieldId("name")}
            name="name"
            type="text"
            autoComplete="name"
            maxLength={60}
            minLength={2}
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>
      )}

      <div className="auth-field">
        <label htmlFor={fieldId("email")}>Email</label>
        <input
          id={fieldId("email")}
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </div>

      <div className="auth-field">
        <label htmlFor={fieldId("password")}>Kata sandi</label>
        <input
          id={fieldId("password")}
          name="password"
          type="password"
          autoComplete={autoComplete}
          aria-describedby={
            mode === "register" ? fieldId("password-hint") : undefined
          }
          minLength={8}
          required
        />
        {mode === "register" && (
          <p id={fieldId("password-hint")} className="auth-hint">
            Minimal 8 karakter.
          </p>
        )}
      </div>

      {state.error && (
        <p className="auth-error" role="alert">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        className="btn btn-primary auth-submit"
        disabled={pending}
      >
        {pending ? pendingLabel : submit}
      </button>
    </form>
  );
}
