import landingBackground from '../assets/landing-ai-background-v4.png'

function PageLayout({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden text-white">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${landingBackground})`,
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.72)_0%,rgba(2,6,23,0.82)_30%,rgba(2,6,23,0.90)_65%,rgba(2,6,23,0.96)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.10),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.08),transparent_24%)]" />

      <div className="relative z-10 min-h-screen backdrop-blur-[1px]">
        {children}
      </div>
    </div>
  )
}

export default PageLayout
