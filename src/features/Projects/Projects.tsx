import ProjectPage from '../../components/project/ProjectPage.tsx'
import { Link } from 'react-router-dom'

export default function Projects() {
  return (
    <div className='w-full max-w-6xl min-h-screen flex flex-col items-center mx-auto px-4 sm:px-8 md:px-10 pt-20 pb-15 relative z-10 animate-fade-in'>
      <div className="flex w-full py-10 flex-col">
        <div className="flex justify-between w-full items-center gap-4 h-10 pb-10 border-b border-gray-600/70">
          <h1 className="font-geist-pixel text-2xl sm:text-3xl text-gray-100">All Projects</h1>
          <Link to="/" className="text-gray-400 hover:text-white transition duration-300 text-sm font-semibold whitespace-nowrap">
            ← BACK HOME
          </Link>
        </div>
        <div className="mt-10 w-full">
          <ProjectPage />
        </div>
      </div>
    </div>
  )
}
