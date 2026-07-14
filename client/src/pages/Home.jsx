import React from 'react';
import Footer from '../components/Footer';
import './Home.css';
import { useAuth } from '../store/auth';

const Home = () => {
    const { courses } = useAuth(); // Fetch courses from useAuth

    const features = [
        {
            title: "Interactive Learning",
            description: "Engage with interactive quizzes, assignments to enhance your learning experience.",
            image: "/images/interactive-courses.png",
            icon: "💡"
        },
        {
            title: "Expert Instructors",
            description: "Learn from industry experts and professionals who are passionate about teaching.",
            image: "/images/expert-instructors.png",
            icon: "👨‍🏫"
        },
        {
            title: "Community Support",
            description: "Join a vibrant community of learners and educators for collaboration and support.",
            image: "/images/community-support.png",
            icon: "🤝"
        },
    ];

    return (
        <div className="home-page-container">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container hero-container-grid">
                    <div className="hero-text-content">
                        <span className="hero-pre-title">🚀 Welcome to the Future of Learning</span>
                        <h1 className="hero-main-title">Empowering Education <br />Through Technology</h1>
                        <p className="hero-subtitle">Discover a new way to learn, collaborate, and grow. Join our community of thousands of students and transform your career.</p>
                        <div className="hero-actions">
                            <a href="/courses" className="btn-hero-primary">Explore Courses</a>
                            <a href="/about" className="btn-hero-secondary">About Us</a>
                        </div>
                    </div>
                    <div className="hero-graphic-container">
                        <div className="hero-floating-card card-1">
                            <span className="card-icon">📚</span>
                            <div className="card-info">
                                <h4>4+ Live Courses</h4>
                                <p>Learn in demand skills</p>
                            </div>
                        </div>
                        <div className="hero-floating-card card-2">
                            <span className="card-icon">⚡</span>
                            <div className="card-info">
                                <h4>Interactive Platform</h4>
                                <p>Self-paced learning</p>
                            </div>
                        </div>
                        <img src="/images/hero-bg.png" className="hero-main-image" alt="EdTech Learning Illustration" />
                    </div>
                </div>
            </section>

            {/* Introduction Section */}
            <section className="intro-section py-5">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 mb-4 mb-lg-0">
                            <div className="intro-badge">✨ EDUCATION REDEFINED</div>
                            <h2 className="intro-title">Welcome to EdTech Platform</h2>
                            <p className="intro-desc">Our mission is to provide the best educational resources and support to help you achieve your learning goals. Explore our interactive courses, learn from expert instructors, and join a community of learners and educators.</p>
                            <div className="intro-stats">
                                <div className="stat-box">
                                    <h3>5K+</h3>
                                    <p>Active Learners</p>
                                </div>
                                <div className="stat-box">
                                    <h3>50+</h3>
                                    <p>Expert Mentors</p>
                                </div>
                                <div className="stat-box">
                                    <h3>95%</h3>
                                    <p>Success Rate</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 text-center">
                            <div className="intro-image-container">
                                <img src="/images/interactive-courses.png" className="intro-image" alt="Platform welcome" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="about-section py-5">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 order-lg-2 mb-4 mb-lg-0">
                            <div className="intro-badge">🔎 WHO WE ARE</div>
                            <h2 className="intro-title">About Us</h2>
                            <p className="intro-desc">
                                At EdTech, we are dedicated to revolutionizing education through technology. 
                                Our platform offers a wide range of interactive courses, expert instructors, 
                                and a supportive community to help learners achieve their goals. Whether you're 
                                looking to upskill, explore new interests, or advance your career, EdTech is here 
                                to empower your learning journey.
                            </p>
                            <div className="mt-4">
                                <a href="/about" className="btn-hero-primary inline-btn">Learn More About Us</a>
                            </div>
                        </div>
                        <div className="col-lg-6 order-lg-1 text-center">
                            <div className="intro-image-container">
                                <img src="/images/community-support.png" className="intro-image" alt="About us team" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Courses Section */}
            <section className="courses-section py-5 bg-light">
                <div className="container">
                    <div className="section-header-centered">
                        <span className="section-tag">POPULAR ONLINE COURSES</span>
                        <h2 className="section-title-main">Our Featured Courses</h2>
                        <p className="section-subtitle-main">Explore our wide range of courses designed to meet your learning needs.</p>
                    </div>
                    <div className="courses-grid-row">
                        {courses && courses.slice(0, 3).map((course, index) => (
                            <div className="course-card-wrapper" key={index}>
                                <div className="premium-course-card">
                                    <div className="course-card-image-header">
                                        <img src="/images/design.png" className="course-card-img" alt={course.courseName} />
                                        <span className="course-price-badge">{course.price}</span>
                                    </div>
                                    <div className="course-card-body-content">
                                        <span className="course-instructor-name">👨‍🏫 {course.instructor}</span>
                                        <h3 className="course-card-title">{course.courseName}</h3>
                                        <p className="course-card-text">{course.description || "No description available."}</p>
                                        <div className="course-card-footer">
                                            <span className="course-duration-tag">⏱️ {course.duration} Weeks</span>
                                            <a href="/courses" className="course-card-btn">Enroll Now</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-5">
                        <a href="/courses" className="btn-explore-more">Explore All Courses</a>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section py-5">
                <div className="container">
                    <div className="section-header-centered">
                        <span className="section-tag">WHY CHOOSE US</span>
                        <h2 className="section-title-main">Unique Platform Features</h2>
                        <p className="section-subtitle-main">Discover the unique features that make our platform stand out from the rest.</p>
                    </div>
                    <div className="row mt-4">
                        {features.map((feature, index) => (
                            <div className="col-md-4 mb-4" key={index}>
                                <div className="premium-feature-card">
                                    <div className="feature-icon-circle">{feature.icon}</div>
                                    <h3 className="feature-card-title">{feature.title}</h3>
                                    <p className="feature-card-text">{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-4">
                        <a href="/features" className="btn-explore-more">Explore More Features</a>
                    </div>
                </div>
            </section>

            {/* Call to Action Section */}
            <section className="cta-section py-5 text-white text-center">
                <div className="container cta-container-inner">
                    <h2 className="cta-heading">Ready to Start Learning?</h2>
                    <p className="cta-text">Join our community of thousands of students and take your career to the next level.</p>
                    <a href="/courses" className="btn-cta-light">Get Started Now</a>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Home;
