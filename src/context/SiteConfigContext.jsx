import React, { createContext, useState, useContext, useEffect } from 'react';
import defaultLogo from '../assets/loogo.jpg';

const SiteConfigContext = createContext();

export const useSiteConfig = () => useContext(SiteConfigContext);

const initialConfig = {
    logo: defaultLogo,
    favicon: '',
    season: '4.0',
    footerTitle: 'IT - UTSAV',
    countdownDate: '2026-04-10',
    adminPassword: 'admin123',
    directorMessage: `On the onset I welcome you to Uttaranchal School of Computing Sciences (USCS), one of the best institutions which is meticulously designed to assist you develop your abilities and professional competencies in the field of Computer Science.

Today is the world of innovation and no innovation can exist without the intervention of technology. Computers have already become an inseparable part of our life. As a consequence, it should come as no surprise that you have a variety of career options in the computer field like Software Developer, Software Engineer, Database Engineer, Cloud Architect, Data Scientist, Business Analyst, Web Designer/Developer, Cyber Security Engineer, to name a few. This uprises the need of technically sound Computer Specialists with core programming and analytical skills.

Our Curriculum based on Choice Based Credit System (CBCS) comprises of Open Electives, Discipline Electives is designed in sync with the latest National Education Policy manifest upon recognising and fostering unique capabilities of each student as well as provides flexible and holistic multidisciplinary education which ensures that students achieve high order of Bloom Taxonomy.

Technology is constantly evolving, and IT Utsav {{season}} serves as a platform for students to explore, learn, and push the boundaries of what’s possible. I encourage every participant to engage with passion, collaborate with peers, and make the most of this exciting experience.`,
    hodMessage: `Welcome to IT-UTSAV {{season}}, a dynamic platform that brings together innovation, creativity, and technical excellence. This tech fest is designed to empower students by providing them with opportunities to showcase their skills, collaborate with peers, and engage in hands-on learning experiences.

At the Uttaranchal School of Computing Sciences, we believe that such events play a pivotal role in nurturing talent, fostering teamwork, and enhancing problem-solving abilities. IT-UTSAV {{season}} is more than just a fest — it’s a journey of exploration, learning, and growth.

I encourage all students to participate actively, challenge themselves, and make the most of this enriching experience. Together, let’s celebrate technology and innovation, paving the way for a brighter future.`,
    terms: `### 1. Acceptance of Terms
By using this website, you acknowledge that you have read, understood, and agreed to these terms. If you do not agree with any part of these terms, please do not use the website.

### 2. Website Usage
- The website is intended for providing information about IT Utsav and its events.
- Users must not misuse the website for fraudulent or malicious activities.
- We reserve the right to modify, suspend, or discontinue any aspect of the website at any time without prior notice.

### 3. Event Registration & Participation
Users may be required to register for events on the website. By registering, you agree to provide accurate and complete information. Event participation is subject to eligibility criteria and guidelines specified on the website.

### 4. Intellectual Property
All content on this website, including text, images, logos, and design, is the property of IT Utsav or its respective owners. Unauthorized use, reproduction, or distribution of any content is strictly prohibited.

### 5. Code of Conduct
Participants and visitors must engage respectfully and professionally. Any form of harassment, discrimination, or unethical behavior will result in disqualification from events and potential banning from the website.

### 6. Privacy Policy
We collect and process user information as per our Privacy Policy. We do not sell or share user data with third parties without consent.

### 7. Limitation of Liability
IT Utsav and its organizers are not responsible for any technical issues, data loss, or damages arising from the use of this website. We do not guarantee the accuracy or completeness of the information provided on the website.

### 8. External Links
The website may contain links to third-party websites. We do not control or endorse the content of external sites. Users are advised to review the terms and policies of external websites before engaging with them.

### 9. Amendments
We reserve the right to update or modify these Terms and Conditions at any time. Continued use of the website after changes constitutes acceptance of the revised terms.

### 10. Contact Information
For any questions or concerns regarding these Terms and Conditions, please contact us at uscsitutsav@gmail.com.`,
    privacy: `### 1. Information We Collect
- Personal Information: Name, email address, phone number, and other details provided during event registration.
- Technical Data: IP address, browser type, device information, and usage data through cookies or analytics tools.
- Communication Data: Any messages or inquiries sent through our contact forms or email.

### 2. How We Use Your Information
- To process event registrations and provide event-related updates.
- To improve website functionality and user experience.
- To respond to user inquiries and provide support.
- To analyze website traffic and user behavior for enhancements.

### 3. Data Sharing and Security
We do not sell, trade, or rent your personal information to third parties. Data may be shared with trusted partners or service providers solely for event management purposes. We implement security measures to protect your personal data but cannot guarantee absolute security.

### 4. Cookies and Tracking Technologies
We use cookies to enhance your browsing experience and analyze website traffic. Users can modify browser settings to disable cookies, but some features may not function properly.

### 5. Third-Party Links
Our website may contain links to third-party sites. We are not responsible for their privacy practices, and users should review their policies before providing any personal information.

### 6. Data Retention
We retain personal data only for as long as necessary for the purposes outlined in this policy. Users may request data deletion by contacting us.

### 7. Your Rights
- The right to access, update, or delete your personal data.
- The right to opt out of marketing communications.
- The right to withdraw consent where applicable.

### 8. Updates to This Policy
We may update this Privacy Policy periodically. Any changes will be posted on this page with an updated effective date.

### 9. Contact Us
For any questions or requests regarding this Privacy Policy, please contact us at uscsitutsav@gmail.com.`,
    disclaimers: [
        { id: 1, text: 'All participants must follow the rules; any violation may lead to disqualification.' },
        { id: 2, text: 'The decision of the organizing committee is final and binding.' },
        { id: 3, text: 'The committee reserves the right to modify, postpone, or cancel any event.' },
        { id: 4, text: 'Organizers are not responsible for any loss, damage, or injury during the event.' },
        { id: 5, text: 'The prize money is cumulative and is subject to change at the discretion of organising committee.' }
    ],
    studentLeads: [
        { id: 1, name: "!,Dr-D(Shaurya Tiwari)", role: "Tech Lead", image: '', description: "Leading the charge with vision and determination." },
        { id: 2, name: "Yatharth Bhatt", role: "Web & Event Lead", image: '', description: "Architecting the future of IT-Utsav." }
    ],
    facultyCoordinators: [
        { id: 1, name: "Ms. Manisha Saini", role: "Faculty Coordinator", image: '', description: "Guiding operations with precision." },
        { id: 2, name: "Ms. Manisha Khanduja", role: "Faculty Coordinator", image: '', description: "Ensuring event excellence." }
    ],
    facultyMentors: [
        { id: 1, name: "Mr. Ajay Singh Rawat", role: "Faculty Mentor", image: '' },
        { id: 2, name: "Mr. Ashish Bhatt", role: "Faculty Mentor", image: '' },
        { id: 3, name: "Mr. Shubham Sharma", role: "Faculty Mentor", image: '' },
        { id: 4, name: "Mr. Praveen Shah", role: "Faculty Mentor", image: '' },
        { id: 5, name: "Mr. Parminder Singh", role: "Faculty Mentor", image: '' },
        { id: 6, name: "Mr. Nitin Sharma", role: "Faculty Mentor", image: '' },
        { id: 7, name: "Ms. Dimple Chaudhary", role: "Faculty Mentor", image: '' },
        { id: 8, name: "Dr. Monisha Awasthi", role: "Faculty Mentor", image: '' },
        { id: 9, name: "Ms. Ruby Faizan", role: "Faculty Mentor", image: '' },
        { id: 10, name: "Dr. Meera Sharma", role: "Faculty Mentor", image: '' },
        { id: 11, name: "Mr. Gaurav Chaudhary", role: "Faculty Mentor", image: '' },
        { id: 12, name: "Ms. Pallavi Raj", role: "Faculty Mentor", image: '' },
        { id: 13, name: "Ms. Divya Pandey", role: "Faculty Mentor", image: '' },
        { id: 14, name: "Ms. Noopur Das", role: "Faculty Mentor", image: '' }
    ],
    coreTeam: [
        { id: 1, name: "Parth Mittal", role: "Core Team", image: '' },
        { id: 2, name: "Vaishnavi Chaudhary", role: "Core Team", image: '' },
        { id: 3, name: "Aditi", role: "Core Team", image: '' },
        { id: 4, name: "Vansh Arora", role: "Core Team", image: '' },
        { id: 5, name: "Shradha", role: "Core Team", image: '' },
        { id: 6, name: "Ankit verma", role: "Core Team", image: '' },
        { id: 7, name: "Surjeet kumar", role: "Core Team", image: '' },
        { id: 8, name: "Sushant Chaudhary", role: "Core Team", image: '' },
        { id: 9, name: "Romit Dutta", role: "Core Team", image: '' },
        { id: 10, name: "Mayank Agarwal", role: "Core Team", image: '' },
        { id: 11, name: "Prashant", role: "Core Team", image: '' },
        { id: 12, name: "Premlata kumari", role: "Core Team", image: '' },
        { id: 13, name: "Govind Madhav", role: "Core Team", image: '' },
        { id: 14, name: "Krishna Thakkar", role: "Core Team", image: '' },
        { id: 15, name: "Himanshu Marskole", role: "Core Team", image: '' },
        { id: 16, name: "Indrajit Das", role: "Core Team", image: '' },
        { id: 17, name: "Baibhav Joshi", role: "Core Team", image: '' },
        { id: 18, name: "Gauri", role: "Core Team", image: '' },
        { id: 19, name: "Shivangi Bhalla", role: "Core Team", image: '' },
        { id: 20, name: "Nandini Agarwal", role: "Core Team", image: '' },
        { id: 21, name: "Tuba Maimoon", role: "Core Team", image: '' },
        { id: 22, name: "Pari Garg", role: "Core Team", image: '' },
        { id: 23, name: "Jatin Kapoor", role: "Core Team", image: '' },
        { id: 24, name: "Mohd. Faizan", role: "Core Team", image: '' },
        { id: 25, name: "Ayush Kulsari", role: "Core Team", image: '' },
        { id: 26, name: "Hardik Arora", role: "Core Team", image: '' }
    ],
    pastEvents: [
        { id: 1, version: "3.0", year: "2025" },
        { id: 2, version: "2.0", year: "2024" },
        { id: 3, version: "1.0", year: "2023" }
    ],
    homeData: {
        hero: {
            typewriter: "Initiating Launch Sequence...",
            description: "USCS Command Center confirms: All systems nominal. Prepare to ascend. Innovation meets navigation."
        },
        sections: [
            {
                id: 1,
                title: "About USCS",
                content: "Uttaranchal School of Computing Sciences (USCS), the faculty of Uttaranchal University-Dehradun, is one of the best Computer Sciences Institution in North India. USCS strives to prepare students to effectively design and develop software applications as well understand their impact in societal contexts and work for sustainable development.",
                points: ['Industry Oriented Curriculum', 'Best Faculty Members', 'Project Based Learning (PBL)', 'Industrial Collaborations'],
                image: '',
                layout: 'left'
            },
            {
                id: 2,
                title: "About IT-UTSAV",
                content: "IT-Utsav is a dynamic tech festival celebrating innovation, creativity, and problem-solving. It features a range of exciting competitions, including website development, coding challenges, quizzes, and gaming showdowns. It brings together tech enthusiasts from all backgrounds.",
                points: [],
                image: '',
                layout: 'right'
            }
        ],
        councilTitle: "High Council",
        councilSubtitle: "The visionaries guiding our mission.",
        missionLogsTitle: "Mission Logs",
        missionLogsSubtitle: "Reliving the legacy of previous expeditions.",
        stats: [
            { id: 1, label: "Prize Sector", value: "₹2 Lakh+", icon: "Trophy", color: "#FFD700" },
            { id: 2, label: "Crew Capacity", value: "2,000+ Cadets", icon: "Users", color: "#00F3FF" },
            { id: 3, label: "Events", value: "15+ Missions", icon: "Activity", color: "#BD00FF" }
        ],
        socialLinks: [
            { id: 1, platform: 'Instagram', url: 'https://www.instagram.com/uscs_uu?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==', icon: 'Instagram' },
            { id: 2, platform: 'LinkedIn', url: 'https://www.linkedin.com/in/uttaranchal-school-of-computing-sciences-uscs-uttaranchal-university-97007237b', icon: 'Linkedin' },
            { id: 3, platform: 'Facebook', url: '#', icon: 'Facebook' },
            { id: 4, platform: 'WhatsApp', url: '#', icon: 'MessageCircle' }
        ],
        registrations: [],
        visitorCount: 1245
    }
};

export const SiteConfigProvider = ({ children }) => {
    const [siteConfig, setSiteConfig] = useState(() => {
        try {
            const savedConfig = localStorage.getItem('siteConfig');
            if (savedConfig) {
                const parsedConfig = JSON.parse(savedConfig);
                return {
                    ...initialConfig,
                    ...parsedConfig,
                    homeData: {
                        ...initialConfig.homeData,
                        ...(parsedConfig.homeData || {})
                    }
                };
            }
            return initialConfig;
        } catch (error) {
            console.error('Error parsing siteConfig from localStorage:', error);
            return initialConfig;
        }
    });

    useEffect(() => {
        localStorage.setItem('siteConfig', JSON.stringify(siteConfig));

        if (siteConfig.favicon) {
            let link = document.querySelector("link[rel~='icon']");
            if (!link) {
                link = document.createElement('link');
                link.rel = 'icon';
                document.getElementsByTagName('head')[0].appendChild(link);
            }
            link.href = siteConfig.favicon;
        }
    }, [siteConfig]);

    const updateConfig = (newConfig) => {
        setSiteConfig(prev => ({ ...prev, ...newConfig }));
    };

    const addDisclaimer = (text) => {
        const newDisclaimer = {
            id: Date.now(),
            text
        };
        setSiteConfig(prev => ({
            ...prev,
            disclaimers: [...prev.disclaimers, newDisclaimer]
        }));
    };

    const updateDisclaimer = (id, text) => {
        setSiteConfig(prev => ({
            ...prev,
            disclaimers: prev.disclaimers.map(d =>
                d.id === id ? { ...d, text } : d
            )
        }));
    };

    const deleteDisclaimer = (id) => {
        setSiteConfig(prev => ({
            ...prev,
            disclaimers: prev.disclaimers.filter(d => d.id !== id)
        }));
    };

    const addStudentLead = (data) => {
        const newItem = { id: Date.now(), ...data };
        setSiteConfig(prev => ({ ...prev, studentLeads: [...prev.studentLeads, newItem] }));
    };
    const updateStudentLead = (id, data) => {
        setSiteConfig(prev => ({
            ...prev,
            studentLeads: prev.studentLeads.map(item => item.id === id ? { ...item, ...data } : item)
        }));
    };
    const deleteStudentLead = (id) => {
        setSiteConfig(prev => ({ ...prev, studentLeads: prev.studentLeads.filter(item => item.id !== id) }));
    };
    const addFacultyCoordinator = (data) => {
        const newItem = { id: Date.now(), ...data };
        setSiteConfig(prev => ({ ...prev, facultyCoordinators: [...prev.facultyCoordinators, newItem] }));
    };
    const updateFacultyCoordinator = (id, data) => {
        setSiteConfig(prev => ({
            ...prev,
            facultyCoordinators: prev.facultyCoordinators.map(item => item.id === id ? { ...item, ...data } : item)
        }));
    };
    const deleteFacultyCoordinator = (id) => {
        setSiteConfig(prev => ({ ...prev, facultyCoordinators: prev.facultyCoordinators.filter(item => item.id !== id) }));
    };
    const addFacultyMentor = (data) => {
        const newItem = { id: Date.now(), ...data };
        setSiteConfig(prev => ({ ...prev, facultyMentors: [...prev.facultyMentors, newItem] }));
    };
    const updateFacultyMentor = (id, data) => {
        setSiteConfig(prev => ({
            ...prev,
            facultyMentors: prev.facultyMentors.map(item => item.id === id ? { ...item, ...data } : item)
        }));
    };
    const deleteFacultyMentor = (id) => {
        setSiteConfig(prev => ({ ...prev, facultyMentors: prev.facultyMentors.filter(item => item.id !== id) }));
    };
    const addCoreTeamMember = (data) => {
        const newItem = { id: Date.now(), ...data };
        setSiteConfig(prev => ({ ...prev, coreTeam: [...prev.coreTeam, newItem] }));
    };
    const updateCoreTeamMember = (id, data) => {
        setSiteConfig(prev => ({
            ...prev,
            coreTeam: prev.coreTeam.map(item => item.id === id ? { ...item, ...data } : item)
        }));
    };
    const deleteCoreTeamMember = (id) => {
        setSiteConfig(prev => ({ ...prev, coreTeam: prev.coreTeam.filter(item => item.id !== id) }));
    };
    const addPastEvent = (data) => {
        const newItem = { id: Date.now(), ...data };
        setSiteConfig(prev => ({ ...prev, pastEvents: [...prev.pastEvents, newItem] }));
    };
    const updatePastEvent = (id, data) => {
        setSiteConfig(prev => ({
            ...prev,
            pastEvents: prev.pastEvents.map(item => item.id === id ? { ...item, ...data } : item)
        }));
    };
    const deletePastEvent = (id) => {
        setSiteConfig(prev => ({ ...prev, pastEvents: prev.pastEvents.filter(item => item.id !== id) }));
    };
    const updateHomeData = (data) => {
        setSiteConfig(prev => ({
            ...prev,
            homeData: { ...prev.homeData, ...data }
        }));
    };

    const addHomeSection = (section) => {
        const newSection = { id: Date.now(), ...section };
        setSiteConfig(prev => ({
            ...prev,
            homeData: {
                ...prev.homeData,
                sections: [...(prev.homeData.sections || []), newSection]
            }
        }));
    };

    const updateHomeSection = (id, data) => {
        setSiteConfig(prev => ({
            ...prev,
            homeData: {
                ...prev.homeData,
                sections: prev.homeData.sections.map(s => s.id === id ? { ...s, ...data } : s)
            }
        }));
    };

    const deleteHomeSection = (id) => {
        setSiteConfig(prev => ({
            ...prev,
            homeData: {
                ...prev.homeData,
                sections: prev.homeData.sections.filter(s => s.id !== id)
            }
        }));
    };
    const addHomeStat = (stat) => {
        const newStat = { id: Date.now(), ...stat };
        setSiteConfig(prev => ({
            ...prev,
            homeData: {
                ...prev.homeData,
                stats: [...(prev.homeData.stats || []), newStat]
            }
        }));
    };

    const updateHomeStat = (id, data) => {
        setSiteConfig(prev => ({
            ...prev,
            homeData: {
                ...prev.homeData,
                stats: (prev.homeData.stats || []).map(s => s.id === id ? { ...s, ...data } : s)
            }
        }));
    };

    const deleteHomeStat = (id) => {
        setSiteConfig(prev => ({
            ...prev,
            homeData: {
                ...prev.homeData,
                stats: (prev.homeData.stats || []).filter(s => s.id !== id)
            }
        }));
    };
    const addSocialLink = (link) => {
        const newLink = { id: Date.now(), ...link };
        setSiteConfig(prev => ({
            ...prev,
            socialLinks: [...(prev.socialLinks || []), newLink]
        }));
    };

    const updateSocialLink = (id, data) => {
        setSiteConfig(prev => ({
            ...prev,
            socialLinks: (prev.socialLinks || []).map(link => link.id === id ? { ...link, ...data } : link)
        }));
    };

    const deleteSocialLink = (id) => {
        setSiteConfig(prev => ({
            ...prev,
            socialLinks: (prev.socialLinks || []).filter(link => link.id !== id)
        }));
    };
    const addRegistration = (registration) => {
        setSiteConfig(prev => ({
            ...prev,
            registrations: [registration, ...(prev.registrations || [])]
        }));
    };

    const incrementVisitorCount = () => {
        setSiteConfig(prev => ({
            ...prev,
            visitorCount: (prev.visitorCount || 0) + 1
        }));
    };

    return (
        <SiteConfigContext.Provider value={{
            siteConfig,
            updateConfig,
            addDisclaimer,
            updateDisclaimer,
            deleteDisclaimer,
            addStudentLead,
            updateStudentLead,
            deleteStudentLead,
            addFacultyCoordinator,
            updateFacultyCoordinator,
            deleteFacultyCoordinator,
            addFacultyMentor,
            updateFacultyMentor,
            deleteFacultyMentor,
            addCoreTeamMember,
            updateCoreTeamMember,
            deleteCoreTeamMember,
            addPastEvent,
            updatePastEvent,
            deletePastEvent,
            updateHomeData,
            addHomeSection,
            updateHomeSection,
            deleteHomeSection,
            addHomeStat,
            updateHomeStat,
            deleteHomeStat,
            addSocialLink,
            updateSocialLink,
            deleteSocialLink,
            addRegistration,
            registrations: siteConfig.registrations || [],
            visitorCount: siteConfig.visitorCount || 0,
            incrementVisitorCount,
            updateAdminPassword: (newPassword) => updateConfig({ adminPassword: newPassword })
        }}>
            {children}
        </SiteConfigContext.Provider>
    );
};
