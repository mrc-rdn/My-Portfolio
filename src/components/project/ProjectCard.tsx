import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { ProjectData } from "../types/project";

interface ProjectCardProps {
    project: ProjectData;
    index: number;

    className?: string;
}

export function ProjectImage({ src, title }: { src: string; title: string }) {
    const [hasError, setHasError] = useState(false);

    if (hasError || !src) {
        return (
            <div className="w-full h-40 sm:h-48 md:h-56 rounded bg-gradient-to-br from-neutral-700 via-neutral-800 to-neutral-900/40 flex flex-col items-center justify-center p-6 border border-neutral-700/50 shadow-inner">
                <span className="font-bitcount text-gray-500 text-3xl font-semibold mb-2">{'</>'}</span>
                <span className="font-saira text-gray-300 text-sm font-semibold text-center">{title}</span>
                <span className="font-saira text-neutral-400 text-xs mt-1">Image Preview</span>
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={title}
            draggable={false}
            className="rounded-2xl w-full h-full sm:h-48 md:h-full object-cover border border-neutral-700/50 shadow-md"
            onError={() => setHasError(true)}
        />
    );
}

export default function ProjectCard({ project, index, className = 'w-12/12 mb-10', }: ProjectCardProps) {
    const navigate = useNavigate();

    return (
        <div
            className={`${className} grayscale hover:grayscale-0 transition duration-300`}

        >
            <div
                className='flex flex-col h-full cursor-pointer'
                onClick={() => navigate(`/projects/${index}`)}
            >
                <div className='p-6 w-full h-full rounded-sm transition-transform duration-300 hover:scale-102 hover:border-white bg-neutral-800/40 backdrop-blur-md flex flex-col justify-between'>

                    <div className='flex flex-col md:flex-row lg:flex-row  justify-between gap-5'>


                        <div className='w-full md:w-6/12 mb-4'>
                            <ProjectImage src={project.img[0]} title={project.title} />

                        </div>

                        <div className='w-full md:w-6/12 h-full flex flex-col gap-5'>
                            <h1 className='font-geist-pixel text-gray-200 text-lg md:text-xl font-semibold mb-3'>{project.title}</h1>
                            <p className='text-gray-400 text-xs md:text-base font-saira line-clamp-3'>{project.description}</p>
                            <div className='flex flex-wrap gap-x-4 gap-y-2 mb-4 text-gray-400'>
                                {project.technologies.slice(0, 3).map((tech, idx) => {
                                    return <span key={idx} className='font-saira text-xs md:text-sm bg-neutral-700/50 px-2.5 py-0.5 rounded'>{tech}</span>
                                })}
                                {project.technologies.length > 3 && (
                                    <span className='font-saira text-xs md:text-sm bg-neutral-700/50 px-2.5 py-0.5 rounded'>
                                        + {project.technologies.length - 3} more
                                    </span>
                                )}
                            </div>
                            <button
                                type='button'
                                className=' text-white font-saira flex items-center gap-1 hover:text-white transition duration-300 text-sm md:text-base cursor-pointer'
                            >
                                Click to View Details <span className='text-white'>→</span>
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}
