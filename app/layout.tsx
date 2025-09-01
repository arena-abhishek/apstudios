// app/layout.tsx
import Navbar from '../components/layout/Navbar'

export default function RootLayout() {
  return (
    <html lang="en">
      <body>
        <Navbar />
     <h1 className="text-3xl font-bold underline">      Hello world!    </h1>
      </body>
    </html>
  )
}

