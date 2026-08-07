"use client"

import { useState } from "react"

import Register from "@modules/account/components/register"
import Login from "@modules/account/components/login"

export enum LOGIN_VIEW {
  SIGN_IN = "sign-in",
  REGISTER = "register",
}

const LoginTemplate = () => {
  const [currentView, setCurrentView] = useState(LOGIN_VIEW.SIGN_IN)

  return (
    <div className="min-h-[calc(100vh-6rem)] bg-[#eef4ff] py-16">
      <div className="content-container mx-auto grid gap-10 lg:grid-cols-[1.2fr_0.9fr] items-center">
        <div className="rounded-[36px] border border-gray-200 bg-white p-12 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
          <p className="text-xs uppercase tracking-[0.3em] text-ui-fg-muted">
            Account access
          </p>
          <h1 className="mt-4 text-5xl font-semibold text-ui-fg-base">
            {currentView === LOGIN_VIEW.SIGN_IN
              ? "Welcome back"
              : "Create your account"}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-ui-fg-muted">
            {currentView === LOGIN_VIEW.SIGN_IN
              ? "Sign in to access your dashboard, order history, and saved addresses."
              : "Join now to save addresses, review past orders, and checkout faster."}
          </p>
        </div>

        <div className="flex items-center justify-center">
          {currentView === LOGIN_VIEW.SIGN_IN ? (
            <Login setCurrentView={setCurrentView} />
          ) : (
            <Register setCurrentView={setCurrentView} />
          )}
        </div>
      </div>
    </div>
  )
}

export default LoginTemplate
