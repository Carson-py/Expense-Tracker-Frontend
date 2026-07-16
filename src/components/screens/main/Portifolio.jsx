import React, { useState } from 'react';
import Index from './Index.css';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Portifolio = () => {
    const [activeTab, setActiveTab] = useState('skills');
    const [showMenu, setShowMenu] = useState(false);
    const baseUrl = 'https://expenses.homehive.co.zw'
    // Contact form state
    const [formData, setFormData] = useState({
        client_name: '',
        client_email: '',
        subject: '',
        message: ''
    });
    const [formErrors, setFormErrors] = useState({});
    const [formLoading, setFormLoading] = useState(false);
    const [skills, setSkills] = useState([]);
    const [skillsLoading, setSkillsLoading] = useState(false);
    const [skillsError, setSkillsError] = useState('');
    const [experiences, setExperiences] = useState([]);
    const [experiencesLoading, setExperiencesLoading] = useState(false);
    const [experiencesError, setExperiencesError] = useState('');
    const [educations, setEducations] = useState([]);
    const [educationsLoading, setEducationsLoading] = useState(false);
    const [educationsError, setEducationsError] = useState('');
    const [projects, setProjects] = useState([]);
    const [projectsLoading, setProjectsLoading] = useState(false);
    const [projectsError, setProjectsError] = useState('');
    const [galleryOpen, setGalleryOpen] = useState(false);
    const [galleryImages, setGalleryImages] = useState([]);
    const [galleryTitle, setGalleryTitle] = useState('');
    const [galleryIndex, setGalleryIndex] = useState(0);
    const [imageLoading, setImageLoading] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);

    const handleTabClick = (tabId) => {
        setActiveTab(tabId);
    };

    const toggleMenu = () => {
        setShowMenu(!showMenu);
    };

    const closeMenu = () => {
        setShowMenu(false);
    };

    // Close menu when clicking outside
    React.useEffect(() => {
        const handleClickOutside = (event) => {
            if (showMenu && !event.target.closest('.nav__menu') && !event.target.closest('.nav__toggle')) {
                setShowMenu(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [showMenu]);

    // Contact form handlers
    const handleFormChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setFormErrors({ ...formErrors, [e.target.name]: '' });
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        // Validate fields
        const errors = {};
        if (!formData.client_name) errors.name = 'Name is required';
        if (!formData.client_email) errors.email = 'Email is required';
        if (!formData.subject) errors.subject = 'Subject is required';
        if (!formData.message) errors.message = 'Message is required';
        setFormErrors(errors);
        if (Object.keys(errors).length > 0) return;
        setFormLoading(true);
        try {
            await axios.post('https://expenses.homehive.co.zw/api/send-email/', formData);
            toast.success('Thank you for reaching out! I will get back to you as soon as I can.');
            setFormData({ client_name: '', client_email: '', subject: '', message: '' });
        } catch (err) {
            toast.error('Failed to send message. Please try again.');
        } finally {
            setFormLoading(false);
        }
    };

    React.useEffect(() => {
        if (activeTab === 'skills') {
            setSkillsLoading(true);
            setSkillsError('');
            axios.get(`${baseUrl}/api/skills/`)
                .then((res) => {
                    setSkills(res.data);
                })
                .catch((err) => {
                    setSkillsError('Failed to load skills.');
                })
                .finally(() => {
                    setSkillsLoading(false);
                });
        }
        if (activeTab === 'experience') {
            setExperiencesLoading(true);
            setExperiencesError('');
            axios.get(`${baseUrl}/api/experiences/`)
                .then((res) => {
                    console.log(res.data)
                    setExperiences(res.data);
                })
                .catch((err) => {
                    setExperiencesError('Failed to load experiences.');
                })
                .finally(() => {
                    setExperiencesLoading(false);
                });
        }
        if (activeTab === 'education') {
            setEducationsLoading(true);
            setEducationsError('');
            axios.get(`${baseUrl}/api/educations/`)
                .then((res) => {
                    console.log(res.data)
                    setEducations(res.data);
                })
                .catch((err) => {
                    setEducationsError('Failed to load education and certification.');
                })
                .finally(() => {
                    setEducationsLoading(false);
                });
        }
        // eslint-disable-next-line
    }, [activeTab]);

    React.useEffect(() => {
        setProjectsLoading(true);
        setProjectsError('');
        axios.get(`${baseUrl}/api/projects/`)
            .then((res) => {
                console.log(res.data)
                setProjects(res.data);
            })
            .catch((err) => {
                setProjectsError('Failed to load projects.');
            })
            .finally(() => {
                setProjectsLoading(false);
            });
    }, []);

    const openGallery = (images, title) => {
        setGalleryImages(images);
        setGalleryTitle(title);
        setGalleryIndex(0);
        setGalleryOpen(true);
        setImageLoading(true);
    };
    const closeGallery = () => {
        setGalleryOpen(false);
        setGalleryImages([]);
        setGalleryTitle('');
        setGalleryIndex(0);
        setImageLoading(false);
    };

    const handlePaymentClick = () => {
        setShowPaymentModal(true);
    };

    const closePaymentModal = () => {
        setShowPaymentModal(false);
    };
    const nextGalleryImage = () => {
        if (galleryImages.length > 1) {
            setImageLoading(true);
            setGalleryIndex((prev) => {
                const newIndex = (prev + 1) % galleryImages.length;
                return newIndex;
            });
        }
    };
    const prevGalleryImage = () => {
        if (galleryImages.length > 1) {
            setImageLoading(true);
            setGalleryIndex((prev) => {
                const newIndex = (prev - 1 + galleryImages.length) % galleryImages.length;
                return newIndex;
            });
        }
    };

    return (
        <>
            <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick pauseOnFocusLoss draggable pauseOnHover />
            <div>
                <main className="main">
                    <header className="header" id="header">
                        <nav className="nav container">
                            <a href="" className="nav__logo">c<span>ar</span>son</a>

                            <div className={`nav__menu ${showMenu ? 'show-menu' : ''}`} id="nav-menu">
                                <ul className="nav__list">
                                    <li>
                                        <a href="#home" className="nav__link active-link" onClick={closeMenu}>Home</a>
                                    </li>

                                    <li>
                                        <a href="#about" className="nav__link" onClick={closeMenu}>About</a>
                                    </li>

                                    <li>
                                        <a href="#services" className="nav__link" onClick={closeMenu}>Services</a>
                                    </li>

                                    <li>
                                        <a href="#portfolio" className="nav__link" onClick={closeMenu}>Portfolio</a>
                                    </li>

                                    <li>
                                        <a href="#contact" className="nav__link" onClick={closeMenu}>Contact</a>
                                    </li>

                                    <li>
                                        <a href="#make_payment" className="nav__link" onClick={closeMenu}>Payments</a>
                                    </li>
                                </ul>

                                {/* Hide nav__close on large screens */}
                                <div className="nav__close hide-on-desktop" id="nav-close" onClick={closeMenu}>
                                    <i className="ui uil-times"></i>
                                </div>
                            </div>

                            <div className="nav__socials">
                                <a href="www.https://www.facebook.com/carson.muzzey/" target="_blank" className="nav__social-link">
                                    <i className="uil uil-facebook-f"></i>
                                </a>

                                <a href="https://www.linkedin.com/in/carson-muzarabani-023173269?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" className="nav__social-link">
                                    <i className="uil uil-linkedin"></i>
                                </a>

                                <a href="https://wa.me/263719510186?text=Hi%20Carson%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20connect!" target="_blank" className="nav__social-link">
                                    <i className="uil uil-whatsapp"></i>
                                </a>

                                <a href="https://github.com/Cavellic/" target="_blank" className="nav__social-link">
                                    <i className="uil uil-github"></i>
                                </a>
                            </div>

                            <div className="nav__btns">
                                <a href="#contact" className="nav__link-btn btn">Let's talk</a>

                                {/* Hide nav__toggle on large screens */}
                                <div className="nav__toggle hide-on-desktop" id="nav-toggle" onClick={toggleMenu}>
                                    <i className="uil uil-bars"></i>
                                </div>
                            </div>
                        </nav>
                    </header>
                    <section className="home" id="home">
                        <div className="home__container container grid">
                            <div className="home__content">
                                <span className="home__subtitle">Welcome to my world</span>
                                <h3 className="home__title">
                                    Hi, I'm Carson Muzarabani, a <span>Software Developer</span> based in
                                    Harare, Zimbabwe.
                                </h3>
                            </div>

                            <img
                                src="carson.jpg"
                                alt="Carson Muzarabani"
                                className="home__img"
                            />
                        </div>
                    </section>

                    <section className="about section" id="about">
                        <div className="about__container container grid">
                            <img
                                src="carson2.jpg"
                                alt=""
                                className="about__img"
                            />

                            <div className="about__content">
                                <h2 className="section__title">About Me</h2>

                                <p className="about__description">
                                    I’m a Full Stack Developer with experience in building web
                                    applications using Django REST Framework and React. I enjoy creating clean, scalable APIs
                                    and responsive UIs. I'm passionate about solving
                                    real-world problems through thoughtful code and design.
                                </p>

                                {/* Tabs: always on one line, scrollable if needed */}
                                <div className="tabs__btns tabs__btns--nowrap">
                                    <span
                                        className={`tabs__btn ${activeTab === 'skills' ? 'tab__active' : ''}`}
                                        onClick={() => handleTabClick('skills')}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        Main Skills
                                    </span>
                                    <span
                                        className={`tabs__btn ${activeTab === 'experience' ? 'tab__active' : ''}`}
                                        onClick={() => handleTabClick('experience')}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        Experience
                                    </span>
                                    <span
                                        className={`tabs__btn ${activeTab === 'education' ? 'tab__active' : ''}`}
                                        onClick={() => handleTabClick('education')}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        Education and Certification
                                    </span>
                                </div>

                                <div className="tabs__content">
                                    {activeTab === 'skills' && (
                                        <div className="tabs__item tab__active" id="skills">
                                            <div className="tabs__data grid">
                                                {skillsLoading ? (
                                                    <p className="tabs__description">Loading skills...</p>
                                                ) : skillsError ? (
                                                    <p className="tabs__description" style={{ color: 'red' }}>{skillsError}</p>
                                                ) : skills && skills.length > 0 ? (
                                                    <ul className="skills__list">
                                                        {skills.map((skill, idx) => (
                                                            <li key={idx} className="skills__item">{skill.name || skill}</li>
                                                        ))}
                                                    </ul>
                                                ) : (
                                                    <p className="tabs__description">No skills found.</p>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {activeTab === 'experience' && (
                                        <div className="tabs__item tab__active" id="experience">
                                            <div className="tabs__data grid">
                                                {experiencesLoading ? (
                                                    <p className="tabs__description">Loading experiences...</p>
                                                ) : experiencesError ? (
                                                    <p className="tabs__description" style={{ color: 'red' }}>{experiencesError}</p>
                                                ) : experiences && experiences.length > 0 ? (
                                                    <ul className="experiences__list">
                                                        {experiences.map((exp, idx) => (
                                                            <li key={idx} className="experiences__item">
                                                                <strong>{exp.title || exp.position || 'Experience'}</strong>
                                                                {exp.company ? ` at ${exp.company}` : ''}
                                                                {exp.from_date ? (
                                                                    <>
                                                                        {' ('}
                                                                        {new Date(exp.from_date).toLocaleDateString(undefined, {
                                                                            year: 'numeric',
                                                                            month: 'short'
                                                                        })}
                                                                        {' to '}
                                                                        {exp.to_date
                                                                            ? new Date(exp.to_date).toLocaleDateString(undefined, {
                                                                                year: 'numeric',
                                                                                month: 'short'
                                                                            })
                                                                            : 'Present'}
                                                                        {')'}
                                                                    </>
                                                                ) : ''}
                                                                {exp.description && <div>{exp.description}</div>}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                ) : (
                                                    <p className="tabs__description">No experiences found.</p>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {activeTab === 'education' && (
                                        <div className="tabs__item tab__active" id="education">
                                            <div className="tabs__data grid">
                                                {educationsLoading ? (
                                                    <p className="tabs__description">Loading education and certification...</p>
                                                ) : educationsError ? (
                                                    <p className="tabs__description" style={{ color: 'red' }}>{educationsError}</p>
                                                ) : educations && educations.length > 0 ? (
                                                    <ul className="educations__list">
                                                        {educations.map((edu, idx) => (
                                                            <li key={idx} className="educations__item">
                                                                <strong>{edu.certification || edu.title || 'Education'}</strong>{edu.institution ? ` at ${edu.institution}` : ''}{edu.year ? ` (${edu.year})` : ''}
                                                                {edu.description && <div>{edu.description}</div>}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                ) : (
                                                    <p className="tabs__description">No education or certification found.</p>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="services section" id="services">
                        <h2 className="section__title">My Services</h2>
                        <p className="section__description">
                            I help businesses and individuals build fast, scalable, and user-friendly web applications using modern technologies.
                        </p>

                        <div className="services__container container grid">
                            <div className="services__item">
                                <i className="uil uil-layer-group services__icon"></i>
                                <h3 className="services__title">Website Development</h3>
                                <p className="services__description">
                                    Custom web development using React and Django REST Framework to create responsive, API-driven websites.
                                </p>
                            </div>

                            <div className="services__item">
                                <i className="uil uil-users-alt services__icon"></i>
                                <h3 className="services__title">Backend Development</h3>
                                <p className="services__description">
                                    Scalable backend systems built with Python and DRF, including authentication, APIs, and database management.
                                </p>
                            </div>
                            <div className="services__item">
                                <i className="uil uil-desktop services__icon"></i>
                                <h3 className="services__title">Full Stack Solutions</h3>
                                <p className="services__description">
                                    End-to-end solutions — from frontend UI to backend logic — tailored to meet your project’s specific needs.
                                </p>
                            </div>
                        </div>
                    </section>


                    {/* Projects */}
                    <section className="portfolio section" id="portfolio">
                        <h2 className="section__title">My Projects</h2>
                        <p className="section__description">
                            {projectsLoading ? 'Loading projects...' : projectsError ? <span style={{ color: 'red' }}>{projectsError}</span> : 'Here are some of my recent projects.'}
                        </p>
                        <div className="portfolio__container container grid">
                            {projectsLoading ? (
                                <p>Loading...</p>
                            ) : projectsError ? (
                                <p style={{ color: 'red' }}>{projectsError}</p>
                            ) : projects && projects.length > 0 ? (
                                projects.map((project, idx) => {
                                    const hasImages = Array.isArray(project.images) && project.images.length > 0;
                                    const coverImg = hasImages ? project.images[0] : null;
                                    const galleryImgs = hasImages && project.images.length > 1 ? project.images.slice(1) : [];
                                    const allImages = hasImages ? project.images : [];

                                    const handleProjectClick = () => {
                                        if (project.link) {
                                            window.open(project.link, '_blank', 'noopener,noreferrer');
                                        } else if (allImages.length > 0) {
                                            openGallery(allImages, project.title || project.name || 'Project Gallery');
                                        }
                                    };

                                    return (
                                        <div
                                            className="portfolio__item"
                                            key={idx}
                                            onClick={handleProjectClick}
                                            style={{
                                                cursor: 'pointer',
                                                transition: 'all 0.3s ease',
                                                borderRadius: '8px',
                                                overflow: 'hidden'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.target.style.transform = 'translateY(-4px)';
                                                e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.target.style.transform = 'translateY(0)';
                                                e.target.style.boxShadow = 'none';
                                            }}
                                        >
                                            {coverImg && (
                                                <img
                                                    src={baseUrl + coverImg.image}
                                                    alt={project.title || `Project Cover`}
                                                    className="portfolio__img"
                                                    style={{ cursor: 'pointer' }}
                                                />
                                            )}
                                            <div className="portfolio__data">
                                                <p className="portfolio__subtitle">{project.project_type || 'Project'}</p>
                                                <h3 style={{ fontSize: '17px', fontWeight: 'bold', color: '#fff' }} className="portfolio__title">{project.name || 'Untitled Project'}</h3>
                                                <p className="portfolio_description">{project.description || ''}</p>
                                                <p style={{
                                                    marginTop: '12px',
                                                    fontSize: '14px',
                                                    color: '#fffb',
                                                    fontWeight: '500'
                                                }}>
                                                    {project.link ? 'Click to view project →' : 'Click to view gallery →'}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <p>No projects found.</p>
                            )}
                        </div>
                    </section>
                    {/* Gallery Modal */}
                    {galleryOpen && (
                        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.9)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }} onClick={closeGallery}>
                            <div style={{ position: 'relative', background: 'transparent', borderRadius: 12, maxWidth: '95vw', maxHeight: '95vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '10px 10px 10px 10px', color: 'rgba(255,255,255,0.98)' }} onClick={e => e.stopPropagation()}>
                                <button onClick={closeGallery} style={{ position: 'absolute', top: 12, right: 12, background: 'transparent', border: 'none', fontSize: 28, cursor: 'pointer', color: '#fff', fontWeight: 'bold', zIndex: 10 }}>&times;</button>
                                {galleryImages.length > 0 && (
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', gap: '12px' }}>
                                        {galleryImages.length > 1 && (
                                            <button onClick={prevGalleryImage} style={{ fontSize: 32, background: 'rgba(0,0,0,0.1)', border: 'none', cursor: 'pointer', padding: '12px 16px', borderRadius: '50%', color: '#fff', transition: 'all 0.3s ease', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }} onMouseEnter={(e) => e.target.style.background = 'rgba(0,0,0,0.2)'} onMouseLeave={(e) => e.target.style.background = 'rgba(0,0,0,0.1)'}>
                                                <i className="uil uil-angle-left-b" style={{ fontSize: '24px' }}></i>
                                            </button>
                                        )}
                                        <div style={{ textAlign: 'center', position: 'relative', flex: '1', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                            {imageLoading && (
                                                <div style={{
                                                    position: 'absolute',
                                                    top: '50%',
                                                    left: '50%',
                                                    transform: 'translate(-50%, -50%)',
                                                    zIndex: 10,
                                                    background: 'rgba(255,255,255,0.9)',
                                                    padding: '20px',
                                                    borderRadius: '8px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '8px'
                                                }}>
                                                    <div style={{ width: '20px', height: '20px', border: '2px solid #333', borderTop: '2px solid transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                                                    
                                                </div>
                                            )}
                                            <img
                                                src={baseUrl + galleryImages[galleryIndex].image}
                                                alt={`Gallery Image ${galleryIndex + 1}`}
                                                className="portfolio__img"
                                                style={{
                                                    maxWidth: '90vw',
                                                    maxHeight: '80vh',
                                                    width: 'auto',
                                                    height: 'auto',
                                                    borderRadius: 12,
                                                    objectFit: 'contain',
                                                    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                                                    border: '1px solid #eee',
                                                    opacity: imageLoading ? 0.5 : 1,
                                                    transition: 'opacity 0.3s ease'
                                                }}
                                                onLoad={() => setImageLoading(false)}
                                                onError={() => setImageLoading(false)}
                                            />
                                            {galleryImages.length > 1 && (
                                                <p style={{ marginTop: '8px', fontSize: '14px', color: '#666', marginBottom: 0 }}>
                                                    {galleryIndex + 1} of {galleryImages.length}
                                                </p>
                                            )}
                                        </div>
                                        {galleryImages.length > 1 && (
                                            <button onClick={nextGalleryImage} style={{ fontSize: 32, background: 'rgba(0,0,0,0.1)', border: 'none', cursor: 'pointer', padding: '12px 16px', borderRadius: '50%', color: '#fff', transition: 'all 0.3s ease', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }} onMouseEnter={(e) => e.target.style.background = 'rgba(0,0,0,0.2)'} onMouseLeave={(e) => e.target.style.background = 'rgba(0,0,0,0.1)'}>
                                                <i className="uil uil-angle-right-b" style={{ fontSize: '24px' }}></i>
                                            </button>
                                        )}
                                    </div>
                                )}
                                {galleryImages.length > 1 && (
                                    <div style={{ marginTop: 15, display: 'flex', gap: 8, justifyContent: 'center', paddingBottom: '5px' }}>
                                        {galleryImages.map((img, idx) => (
                                            <span
                                                key={idx}
                                                style={{
                                                    width: 12,
                                                    height: 12,
                                                    borderRadius: '50%',
                                                    background: idx === galleryIndex ? '#fff' : '#ccc',
                                                    display: 'inline-block',
                                                    cursor: 'pointer',
                                                    transition: 'all 0.3s ease'
                                                }}
                                                onClick={() => {
                                                    setImageLoading(true);
                                                    setGalleryIndex(idx);
                                                }}
                                                onMouseEnter={(e) => e.target.style.background = idx === galleryIndex ? '#fff' : '#999'}
                                                onMouseLeave={(e) => e.target.style.background = idx === galleryIndex ? '#fff' : '#ccc'}
                                            ></span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Payment Modal */}
                    {showPaymentModal && (
                        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.9)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={closePaymentModal}>
                            <div style={{ position: 'relative', background: '#fff', padding: '2rem', borderRadius: '12px', minWidth: '400px', maxWidth: '90vw', textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }} onClick={e => e.stopPropagation()}>
                                <button onClick={closePaymentModal} style={{ position: 'absolute', top: '12px', right: '12px', background: 'transparent', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#333', fontWeight: 'bold' }}>&times;</button>
                                <div style={{ marginBottom: '1rem' }}>
                                    <i className="uil uil-construction" style={{ fontSize: '48px', color: 'var(--first-color)', marginBottom: '1rem' }}></i>
                                </div>
                                <h3 style={{ marginBottom: '1rem', fontSize: '24px', fontWeight: '600', color: '#333' }}>Under Development</h3>
                                <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                                    This payment feature is currently under development. Please check back next time or contact me directly for payment arrangements.
                                </p>
                                <button onClick={closePaymentModal} style={{ background: 'var(--first-color)', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '6px', cursor: 'pointer', fontSize: '16px', fontWeight: '500' }}>
                                    Got it
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Contact */}
                    <section className="contact section" id="contact">
                        <div className="contact__container container grid">
                            <div className="contact__content">
                                <h2 className="section__title">Contact Me</h2>
                                <p className="contact__description">
                                    I am available for freelance work. Connect me via phone &nbsp;
                                    <a href="tel:+263774793728">+263 774 793 728</a> or email using the form below.
                                </p>
                                <form className="contact__form" id="contact-form" onSubmit={handleFormSubmit} noValidate>
                                    <div className="contact__form-input">
                                        <input
                                            type="text"
                                            name="client_name"
                                            placeholder="Your name"
                                            className="contact__input"
                                            id="contact-name"
                                            value={formData.client_name}
                                            onChange={handleFormChange}
                                            disabled={formLoading}
                                            style={formErrors.name ? { borderColor: 'red' } : {}}
                                        />
                                        {/* {formErrors.name && <p className="error__message" style={{ color: 'red' }}>{formErrors.name}</p>} */}
                                    </div>
                                    <div className="contact__form-input">
                                        <input
                                            type="email"
                                            name="client_email"
                                            placeholder="Your e-mail"
                                            className="contact__input"
                                            id="contact-email"
                                            value={formData.client_email}
                                            onChange={handleFormChange}
                                            disabled={formLoading}
                                            style={formErrors.email ? { borderColor: 'red' } : {}}
                                        />
                                        {/* {formErrors.email && <p className="error__message" style={{ color: 'red' }}>{formErrors.email}</p>} */}
                                    </div>
                                    <div className="contact__form-input">
                                        <input
                                            type="text"
                                            name="subject"
                                            placeholder="Write your subject"
                                            className="contact__input"
                                            id="contact-subject"
                                            value={formData.subject}
                                            onChange={handleFormChange}
                                            disabled={formLoading}
                                            style={formErrors.subject ? { borderColor: 'red' } : {}}
                                        />
                                        {/* {formErrors.subject && <p className="error__message" style={{ color: 'red' }}>{formErrors.subject}</p>} */}
                                    </div>
                                    <div className="contact__form-input">
                                        <textarea
                                            name="message"
                                            id="contact-message"
                                            className="contact__input textarea"
                                            placeholder="Your message"
                                            value={formData.message}
                                            onChange={handleFormChange}
                                            disabled={formLoading}
                                            style={formErrors.message ? { borderColor: 'red' } : {}}
                                        ></textarea>
                                        {/* {formErrors.message && <p className="error__message" style={{ color: 'red' }}>{formErrors.message}</p>} */}
                                    </div>
                                    <button type="submit" className="btn" disabled={formLoading} style={{ minWidth: 120, padding: '15px', backgroundColor: '#befc', border: 'none', color: '#fffb' }}>
                                        {formLoading ? 'Sending...' : 'Send Message'}
                                    </button>
                                </form>
                            </div>
                            <img
                                src="carson5.jpg"
                                alt=""
                                className="contact__img"
                            />
                        </div>
                    </section>

                    <div id="make_payment" className="payment__section">
                        <h2 className="section__title">Make Payment</h2>
                        <p style={{textAlign: 'center'}} className="contact__description">
                            Please feel comfortable to make payment on this platform incase am not reachable.
                        </p>

                        <h3 style={{textAlign: 'center', marginBottom: '2rem', color: 'var(--title-color)'}}>Payment Methods</h3>

                        <div className="payment__methods">
                            <div className="payment__method" onClick={handlePaymentClick}>
                                <div className="payment__image-container">
                                    <img 
                                        src="data:image/png;base64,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" 
                                        alt="Ecocash USD" 
                                        className="payment__image"
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            e.target.nextSibling.style.display = 'block';
                                        }}
                                    />
                                    <i className="uil uil-mobile-android payment__icon payment__fallback-icon"></i>
                                </div>
                                <span className="payment__label">Ecocash USD</span>
                            </div>
                            <div className="payment__method" onClick={handlePaymentClick}>
                                <div className="payment__image-container">
                                    <img 
                                        src="data:image/png;base64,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" 
                                        alt="One Money" 
                                        className="payment__image"
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            e.target.nextSibling.style.display = 'block';
                                        }}
                                    />
                                    <i className="uil uil-credit-card payment__icon payment__fallback-icon"></i>
                                </div>
                                <span className="payment__label">One Money</span>
                            </div>
                            <div className="payment__method" onClick={handlePaymentClick}>
                                <div className="payment__image-container">
                                    <img 
                                        src="data:image/png;base64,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" 
                                        alt="Inn Bucks" 
                                        className="payment__image"
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            e.target.nextSibling.style.display = 'block';
                                        }}
                                    />
                                    <i className="uil uil-wallet payment__icon payment__fallback-icon"></i>
                                </div>
                                <span className="payment__label">Inn Bucks</span>
                            </div>
                            <div className="payment__method" onClick={handlePaymentClick}>
                                <div className="payment__image-container">
                                    <img 
                                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHFqYMywzyMaFU8Ngfk4QbAXNyUcpC65Bd8Q&s" 
                                        alt="Visa" 
                                        className="payment__image"
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            e.target.nextSibling.style.display = 'block';
                                        }}
                                    />
                                    <i className="uil uil-visa payment__icon payment__fallback-icon"></i>
                                </div>
                                <span className="payment__label">Visa</span>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <footer className="footer">
                        <div className="footer__container container grid">
                            <a href="{% url 'home' %}" className="footer__logo"
                            >c<span>ar</span>son</a
                            >

                            <div className="footer_socials">
                                <a
                                    href="https://www.facebook.com/carson.muzzey/"
                                    target="_blank"
                                    className="footer__social-link"
                                >
                                    <i className="uil uil-facebook-f"></i>
                                </a>

                                <a
                                    href="https://www.linkedin.com/in/carson-muzarabani-023173269?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                                    target="_blank"
                                    className="footer__social-link"
                                >
                                    <i className="uil uil-linkedin"></i>
                                </a>

                                <a
                                    href="https://wa.me/263774793728?text=Hi%20Carson%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20connect!"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="footer__social-link"
                                >
                                    <i className="uil uil-whatsapp"></i>
                                </a>

                                <a
                                    href="https://github.com/Cavellic/"
                                    target="_blank"
                                    className="footer__social-link"
                                >
                                    <i className="uil uil-github"></i>
                                </a>
                            </div>

                            <p className="footer__copyright">&copy;{new Date().getFullYear()}. All rights reserved</p>
                        </div>
                    </footer>
                    {/* Scroll up */}
                    <a href="#" className="scrollup" id="scroll-up">
                        <i className="uil uil-angle-up scrollup__icon"></i>
                    </a>
                </main>
            </div>
        </>
    )
}

export default Portifolio
