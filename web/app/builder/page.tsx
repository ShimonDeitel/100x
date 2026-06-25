import Navbar from '@/components/Navbar'
import BuilderEditor from '@/components/BuilderEditor'

export const metadata = {
  title: '100x Builder — Build your iOS app',
  description: 'Describe your app and 100x builds, compiles, and ships it to the App Store.',
}

export default function BuilderPage() {
  return (
    <main className="min-h-screen" style={{ background: '#000' }}>
      <Navbar />
      <div className="pt-14">
        <BuilderEditor />
      </div>
    </main>
  )
}
