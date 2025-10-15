export default function AdminLoginPage() {
  return (
    <main className="site-container py-12">
      <h1 className="text-2xl font-semibold">Admin login</h1>
      <p className="text-zinc-400 mt-2">Enter the admin password to continue.</p>

      <form
        action="/admin/login/action"
        method="POST"
        className="mt-6 max-w-sm space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
      >
        <label className="block text-[11px] uppercase tracking-[.18em] text-zinc-400" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          className="h-11 w-full rounded-lg border border-white/10 bg-white/5 px-3 outline-none focus:border-white/20"
          required
        />
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center rounded-lg bg-white px-5 text-sm font-medium text-zinc-900 hover:bg-zinc-100"
        >
          Sign in
        </button>
      </form>
    </main>
  );
}