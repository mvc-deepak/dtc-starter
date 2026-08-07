import { login } from "@lib/data/customer"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import Input from "@modules/common/components/input"
import { useActionState } from "react"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Login = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(login, null)

  return (
    <div
      className="max-w-md w-full rounded-[28px] border border-gray-200 bg-white p-10 shadow-sm"
      data-testid="login-page"
    >
      <div className="mb-8 text-center">
        <h1 className="text-3xl-semi uppercase tracking-[0.12em]">
          Welcome back
        </h1>
        <p className="text-base-regular text-ui-fg-muted mt-3">
          Sign in to continue to your account and complete checkout faster.
        </p>
      </div>
      {message?.state === "verification_required" && (
        <div
          className="w-full mb-6 rounded-[24px] bg-[#f7f8fb] border border-gray-200 p-4 text-center text-base-regular text-ui-fg-base"
          data-testid="login-verification-message"
        >
          We sent a verification link to <strong>{message.email}</strong>.
          Please verify your email, then sign in.
        </div>
      )}
      <form className="w-full" action={formAction}>
        <div className="flex flex-col w-full gap-y-4">
          <Input
            label="Email"
            name="email"
            type="email"
            title="Enter a valid email address."
            autoComplete="email"
            required
            data-testid="email-input"
          />
          <Input
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            data-testid="password-input"
          />
        </div>
        <ErrorMessage
          error={message?.state === "error" ? message.error : null}
          data-testid="login-error-message"
        />
        <SubmitButton data-testid="sign-in-button" className="w-full mt-6">
          Sign in
        </SubmitButton>
      </form>
      <div className="mt-8 text-center text-ui-fg-base text-small-regular">
        Not a member?{" "}
        <button
          onClick={() => setCurrentView(LOGIN_VIEW.REGISTER)}
          className="underline"
          data-testid="register-button"
        >
          Join us
        </button>
        .
      </div>
    </div>
  )
}

export default Login
