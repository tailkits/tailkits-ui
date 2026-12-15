export default function SignIn1() {
  return (
    <div className="@container/hero relative isolate overflow-hidden font-sans text-base text-foreground bg-background text-left [--mute:color-mix(in_srgb,var(--foreground)_5%,var(--background))] [--g0:#e9ebee] [--g1:#7ca5c1] [--g2:#b298d0] dark:[--g0:#1b1d21] dark:[--g1:#2c495d] dark:[--g2:#432b5f] @min-[860px]/hero:dark:[--g0:#1b1d21] @min-[860px]/hero:dark:[--g1:#2c495d] @min-[860px]/hero:dark:[--g2:#432b5f] antialiased">
      <section className="relative grid @min-[860px]/hero:grid-cols-[minmax(0px,1fr)_minmax(0px,1fr)] @min-[860px]/hero:min-h-[720px]">
        <div
          className="hidden [background-color:var(--g0)] bg-[image:radial-gradient(90%_60%_at_0%_0%,var(--g1)_0%,transparent_70%),radial-gradient(90%_60%_at_100%_100%,var(--g2)_0%,transparent_70%)] @min-[860px]/hero:block"
          aria-hidden="true"
        />
        <div className="flex flex-col items-center w-full max-w-[400px] mx-auto text-center py-14 px-5 @min-[860px]/hero:py-24 @min-[860px]/hero:self-center">
          <a
            className="inline-flex items-center gap-2 text-[16px] leading-5 font-semibold tracking-[-0.01em] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
            href="#"
          >
            <svg
              className="w-5.5 h-5.5 fill-current"
              aria-hidden="true"
              viewBox="0 0 32 32"
            >
              <path d="M19.9825 0C19.6374 4.78312 17.5074 9.07169 14.2553 12.203C17.9566 9.44226 22.5475 7.808 27.52 7.808C29.0547 7.808 30.553 7.96367 32 8.26007V19.8528C30.6297 19.2479 29.1141 18.912 27.52 18.912C21.3874 18.912 16.416 23.8834 16.416 30.016C16.416 30.6932 16.4766 31.3562 16.5927 32H5.39942C5.34155 31.3464 5.312 30.6846 5.312 30.016C5.312 23.6486 7.99172 17.9071 12.2849 13.8577C9.17118 16.1306 5.33424 17.472 1.184 17.472C0.786337 17.472 0.39155 17.4597 0 17.4354V7.97434C0.387831 8.02295 0.78299 8.048 1.184 8.048C5.92134 8.048 9.84226 4.5525 10.5083 0H19.9825Z" />
            </svg>
            <span>saaslandings</span>
          </a>
          <h2 className="font-heading mt-7 text-balance tracking-[-0.02em] text-[30px] leading-[1.1] font-normal max-w-[16em] text-foreground [font-optical-sizing:auto]">
            Sign in
          </h2>
          <p className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-sm/5 font-medium text-muted-foreground @min-[860px]/hero:text-base/6">
            Welcome to
            <a
              className="font-medium shadow-[inset_0_0_0_1px_var(--border)] py-0.5 px-2 rounded-full [background-color:var(--mute)] @min-[860px]/hero:text-sm/5 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
              href="#"
            >
              SaaS Landings
            </a>
          </p>
          <form className="grid gap-3.5 w-full mt-8 text-left">
            <div className="grid gap-1.5 min-w-0">
              <label
                className="text-sm/5 font-medium text-foreground"
                htmlFor="s1-email"
              >
                Email
              </label>
              <input
                className="[outline:0px] block w-full min-w-0 bg-card shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] not-italic font-medium text-sm/5 font-sans text-foreground py-2.5 px-3 rounded-(--radius) [appearance:none] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] focus:shadow-[inset_0_0_0_1.5px_var(--foreground)] placeholder:text-tk-faint placeholder:opacity-100"
                id="s1-email"
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
              />
            </div>
            <div className="grid gap-1.5 min-w-0">
              <label
                className="text-sm/5 font-medium text-foreground"
                htmlFor="s1-pw"
              >
                Password
              </label>
              <input
                className="[outline:0px] block w-full min-w-0 bg-card shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] not-italic font-medium text-sm/5 font-sans text-foreground py-2.5 px-3 rounded-(--radius) [appearance:none] focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] focus:shadow-[inset_0_0_0_1.5px_var(--foreground)] placeholder:text-tk-faint placeholder:opacity-100"
                id="s1-pw"
                type="password"
                placeholder="Enter your password"
                autoComplete="current-password"
              />
            </div>
            <a
              className="text-foreground text-sm/5 font-semibold justify-self-end -mt-1 focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:underline hover:underline-offset-[3px]"
              href="#"
            >
              Forgot password
            </a>
            <div className="grid gap-3 mt-2.5">
              <button
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-primary cursor-pointer text-primary-foreground w-full not-italic py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                type="submit"
              >
                Sign in
              </button>
              <button
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm/5 font-medium bg-secondary cursor-pointer text-secondary-foreground shadow-[inset_0_0_0_1px_var(--tk-secondary-line)] w-full not-italic py-2.5 px-4 rounded-(--radius) focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px]"
                type="button"
              >
                <svg
                  className="w-4 h-4 fill-current opacity-60"
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                >
                  <path d="M9.200 1.200 3 9.200h4.200l-1 5.600 6.400-8.200H8.400z" />
                </svg>
                Sign in with Google
              </button>
            </div>
          </form>
          <p className="mt-7 flex flex-wrap justify-center gap-y-1 gap-x-1.5 text-sm/5 font-medium text-muted-foreground">
            Don’t have an account?
            <a
              className="text-foreground text-sm/5 font-semibold focus-visible:[outline:2px_solid_var(--foreground)] focus-visible:outline-offset-[2px] hover:underline hover:underline-offset-[3px]"
              href="#"
            >
              Sign up
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
