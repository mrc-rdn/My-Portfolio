import { GitHubCalendar } from "react-github-calendar";
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import ProjectPage from '../../components/project/ProjectPage.tsx'
import type { ProjectHighlightData, socialaccount } from "../../components/types/project.ts";
import Project from '../../components/project/Project.tsx'
import InfiniteCarousel from '../../components/project/InfiniteCarousel.tsx'
import { projects } from '../../components/project/ProjectPage.tsx'


export default function Home() {


    const [show, setShow] = useState<boolean>(true);

    const [showScrollGuide, setShowScrollGuide] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollGuide(false);
        };

        // { once: true } auto-removes the listener after it fires once —
        // no need for manual cleanup logic beyond the returned function
        window.addEventListener("scroll", handleScroll, { once: true });

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);


    const partners = [
        { logo: "✿", name: "Cognition", subtitle: "AMBASSADOR" },
        { logo: "AMD", name: "AMD AI", subtitle: "AMBASSADOR" },
        { logo: "▶▶▶", name: "StellarPH", subtitle: "PH100 · 2025" },
    ];

    const stats = [
        { isResume: false, number: "10+", label: "CLIENTS" },
        { isResume: false, number: "3+ yrs", label: "SHIPPING" },

        { isResume: true, number: "Download Resume", label: "RESUME" },
    ];

    const socialAccount: socialaccount[] = [{ id: 1, social: 'github ↗\uFE0E', link: 'https://github.com/mrc-rdn' },
    { id: 2, social: 'linkedin ↗\uFE0E', link: 'https://www.linkedin.com/in/john-marco-ardina-71b166371/' },
    { id: 3, social: 'instagram ↗\uFE0E', link: 'https://www.instagram.com/mrc_rdna/' }]

    const projectHightlightData: ProjectHighlightData[] = [
        { title: 'E-Kabuhayan', year: 2025, description: 'web-based application designed to help students, teachers, and administrators manage courses, track progress, and access learning materials efficiently and securely.' },
        { title: 'Nex-TOS', year: 2026, description: 'web-based business operations and service management platform that streamlines equipment management, technician workflows, client services, inventory, billing, and field operations.' },
        { title: 'SK Logistics FMS', year: 2026, description: 'SK Logistics FMS is an enterprise-grade **Fleet Management System** built as a web application. It is designed to manage the full operations of a trucking/logistics company — vehicles, drivers, trips, payroll, billing, and more.' }
    ]

    const stack: string[] = [
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "PostgreSQL",
        "Supabase",
        "AWS",
        'Tailwind'

    ];

    const certifications = [
        {
            title: 'Practical Software Development',
            issuer: 'TestDome',
            year: '2026',
            link: 'https://www.testdome.com/certificates/73dac721a5f244da8bf38543aa11915d',
            img: '/images/testdome.webp'
        },
        {
            title: 'The Complete 2024 Web Dev Bootcamp',
            issuer: 'Udemy',
            year: '2026',
            link: 'https://www.udemy.com/certificate/UC-f94a58a3-4716-4ee5-affd-4fcecbc28526/',
            img: '/images/App Brewery.jpg'
        }
    ];

    const [isOpen, setIsOpen] = useState<boolean>(false);

    const email = "johnmarcoardina49@gmail.com";
    const [copied, setCopied] = useState(false);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 2000);
        } catch (err) {
            console.error("Failed to copy:", err);
        }
    };

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("show");
                        entry.target.classList.add("disapper");
                        observer.unobserve(entry.target);

                    }
                });
            },
            {
                threshold: 0.6,

            }
        );

        const blocks = document.querySelectorAll(".block");
        const guide = document.querySelectorAll(".guide");



        blocks.forEach((block) => observer.observe(block));

        return () => observer.disconnect();
    }, []);

    return (
        <div className='w-full sm:w-auto md:w-185 lg:w-250 h-screen flex flex-col items-center mx-auto '>
            <div className=' flex flex-col sm:flex-row items-center sm:icenterstart pt-5 pb-15'>
                <div>

                    <div className="flex flex-col sm:flex-row items-center sm:icenterstart pt-30 pb-15">
                        <img src="/images/Mrc.png" alt="" className='sm:h-70 sm:w-70 w-70 ' />
                        <div className='text-gray-400 w-full mt-10 sm:mt-0'>
                            <h1 className='text-gray-100 font-geist-pixel sm:text-3xl text-2xl sm:ml-10 title'>John Marco Ardina</h1>
                            <p className=" font-display font-saira text-lg  text-[15px] sm:ml-10 py-3 paragraph">
                                I am a Full Stack Developer dedicated to helping teams build reliable and
                                effective solutions with passion and excellence.
                            </p>
                            <p className="font-display font-saira text-lg  text-[15px] sm:ml-10 py-3 paragraph">
                                Transforming creative ideas, code, and concepts into engaging digital experiences
                                that inspire, solve problems, and create lasting impact.
                            </p>
                            <div className="sm:px-10 py-3 w-full flex  flex-wrap ">
                                {
                                    socialAccount.map((items, index) => {
                                        return (
                                            <a
                                                key={items.id}
                                                className={`text-[13px] m-2 element${items.id}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                href={items.link}>
                                                {items.social}

                                            </a>
                                        )
                                    })
                                }
                                <button className="text-[13px] m-2 element4"
                                    onClick={() => { setIsOpen(!isOpen) }}
                                >
                                    Email
                                </button>
                            </div>
                        </div>
                    </div>


                    <section className="relative mx-auto overflow-hidden text-white">
                        <div className="relative z-10 border-t border-white/15">



                            {/* Statistics */}
                            <div className="grid grid-cols-1 border-t border-white/15 sm:grid-cols-3">
                                {stats.map((stat, index) => {
                                    const content = (
                                        <>
                                            <h2 className="font-geist-pixel text-2xl tracking-tight">
                                                {stat.number}
                                                <span className="ml-2 text-xs text-white/30">↗</span>
                                            </h2>

                                            <p className="mt-2 font-geist-pixel text-xs tracking-wide text-white/50">
                                                {stat.label}
                                            </p>
                                        </>
                                    );

                                    const styles = `min-h-[112px] px-6 py-7 ${index !== 0 ? "sm:border-l border-white/15" : ""
                                        }`;

                                    return stat.isResume ? (
                                        <a
                                            key={stat.label}
                                            href="/resume.pdf"
                                            download="John-Marco-Ardina-Resume.pdf"
                                            className={`${styles} block group hover:bg-white/5 transition-colors`}
                                        >

                                            {content}
                                        </a>
                                    ) : (
                                        <div key={stat.label} className={styles}>

                                            {content}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Dotted background */}
                        {/* <div
                            className="pointer-events-none absolute bottom-0 left-0 h-12 w-full opacity-30"
                            style={{
                                backgroundImage: "radial-gradient(#777 1px, transparent 1px)",
                                backgroundSize: "12px 12px",
                                maskImage: "linear-gradient(to bottom, transparent, black)",
                                WebkitMaskImage: "linear-gradient(to bottom, transparent, black)",
                            }}
                        /> */}
                    </section>
                </div>

            </div >



            <h1 className={`font-saira animate-bounce transition-all duration-300 guide`}>
                ↓ Scroll Down ↓
            </h1>



            <div className="flex w-full mt-10 flex-col block">
                <div className="flex justify-between w-full items-center h-10 pb-10 border-b border-gray-600/70 mb-10">
                    <h1 className="font-geist-pixel text-xl text-gray-100">01 — Projects</h1>
                    <Link to="/projects" className="font-saira text-gray-100 hover:text-white transition duration-300">ALL PROJECTS →</Link>



                </div>

                <InfiniteCarousel
                    items={projects}
                    ariaLabel='Featured projects carousel'
                    autoplayIntervalMs={4500}
                    transitionDurationMs={520}
                    renderItem={(project, index, { isDuplicate }) => (
                        <Project
                            project={project}
                            index={index}
                            isDuplicate={isDuplicate}
                            className='w-full h-full'
                        />
                    )}
                />








            </div>

            <div className="flex w-full py-15 flex-col block">
                <div className="flex justify-between w-full items-center h-10 pb-10 border-b border-gray-600/70">
                    <h1 className="font-geist-pixel text-xl text-gray-100">02 — Experince</h1>
                    <Link to="/experience" className="font-saira text-gray-100 hover:text-white transition duration-300">FULL HISTORY →</Link>



                </div>


                <div className="  border-b border-gray-600/70 py-5">
                    <div className="w-full flex justify-between">
                        <p className="font-saira text- text-gray-400">2026</p>
                        <h1 className="font-saira font-bold  text-gray-100 w-90">Software Development Intern</h1>
                        <p className="font-saira text- text-gray-400">NexVision Inc.</p>
                    </div>

                </div>
                <div className="  border-b border-gray-600/70 py-5">
                    <div className="w-full flex justify-between">
                        <p className="font-saira text- text-gray-400">2025</p>
                        <h1 className="font-saira font-bold  text-gray-100 w-90">Software Development</h1>
                        <p className="font-saira text- text-gray-400">NexVision Inc.</p>
                    </div>

                </div>

            </div>

            <div className="flex w-full py-15 flex-col block">
                <div className="flex justify-between w-full items-center h-10 pb-10 border-b border-gray-600/70">
                    <h1 className="font-geist-pixel text-xl text-gray-100">03 — Stack</h1>
                    <Link to="/stack" className="font-saira text-gray-100 hover:text-white transition duration-300">VIEW ALL →</Link>



                </div>


                <div className="  py-5 flex flex-wrap ">
                    {
                        stack.map((items, index) => {
                            return (
                                <p className="px-3 py-1 font-saira text-sm text-gray-400 border mr-2 mb-2 rounded-lg 
                                hover:text-gray-100 duration-100 ease-in-out hover:animate-bounce">{items}</p>
                            )
                        })
                    }
                    <p className="px-3 py-1 font-saira text-sm text-gray-400 border border-dashed mr-2 mb-2 rounded-lg 
                        hover:text-gray-100 duration-100 ease-in-out hover:animate-bounce">More</p>

                </div>

            </div>

            <div className="flex w-full py-15 flex-col block">
                <div className="flex justify-between w-full items-center h-10 pb-10 border-b border-gray-600/70">
                    <h1 className="font-geist-pixel text-xl text-gray-100">04 — Certifications</h1>
                    <Link to="/certifications" className="font-saira text-gray-100 hover:text-white transition duration-300">VIEW ALL →</Link>
                </div>
                <div className="py-5 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                    {
                        certifications.map((cert, index) => {
                            return (
                                <a
                                    key={index}
                                    href={cert.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-5 rounded-2xl border border-neutral-800/80 bg-neutral-900/40 hover:border-white transition duration-300 flex flex-col justify-between min-h-[140px] cursor-pointer"
                                >
                                    <div className="flex justify-between items-start gap-4">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider leading-none">{cert.issuer}</span>
                                            <h3 className="font-saira font-bold text-base text-gray-100 mt-1.5 leading-snug">{cert.title}</h3>
                                        </div>
                                        <img className="w-10 h-10 rounded-lg object-contain bg-neutral-900 p-1 border border-neutral-800/80 shrink-0" src={cert.img} alt="" />
                                    </div>
                                    <div className="flex justify-between items-center mt-4 text-xs text-gray-500">
                                        <span>Earned {cert.year}</span>
                                        <p className="text-white text-[11px] font-semibold">{'Verify ↗\uFE0E'}</p>
                                    </div>
                                </a>
                            )
                        })
                    }
                </div>
            </div>
            <div className="w-full h-screen bg-blue-100">

            </div>

            <div className={isOpen ? ("w-full h-screen bg-white/50 fixed inset-0 flex items-center justify-center") : ('hidden')} >
                <div className="w-100 h-55 rounded-xl bg-neutral-800 text-gray-200 p-7 relative">
                    <button className="text-[13px] absolute ml-85 top-4"
                        onClick={() => { setIsOpen(false) }}
                    >
                        ⨉
                    </button>

                    <p className="text-sm font-geist-pixel">Get in touch</p>

                    <p className="text-lg font-geist-pixel text-lg my-2">say hello</p>
                    <p className="font-saira text-sm my-4">For work, collabs, or just to say hi — drop me a line.</p>
                    <div className="flex items-center justify-between bg-zinc-900 border border-zinc-700 rounded-xl p-1 px-2 max-w-md">
                        <span className="text-white text-sm">{email}</span>

                        <button
                            onClick={copyEmail}
                            className="bg-white text-black px-4 py-2 px-2 rounded-lg hover:bg-gray-200 transition text-sm"
                        >
                            {copied ? "Copied!" : "Copy"}
                        </button>
                    </div>
                </div>
            </div>


        </div >
    )
}
