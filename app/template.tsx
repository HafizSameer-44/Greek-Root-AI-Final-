/** Remounts on navigation, which gives each page a short fade as it arrives. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>
}
