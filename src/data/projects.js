const projects = [
    {
        id: 1,
        title: "F1TENTH Racing Line Optimization",
        category: "Robotics",
        description:
            "Our team built a pipeline that turns track maps into racing lines and speed targets for an autonomous car. We tested the trajectories in simulation using a pure pursuit controller.",
        technologies: ["Python", "ROS 2", "CasADi"],
        github: "https://github.com/naivydominguez/f1tenth-racing-line-optimization",
        featured: true,
    },

    {
        id: 2,
        title: "Governed Prompt Gateway",
        category: "AI Governance",
        description:
            "Our team built a gateway that routes insurance customer service requests by intent and risk level. I fine-tuned a BERT classifier to detect toxic language and contributed to the automated test suite.",
        technologies: [
            "Python",
            "LangGraph",
            "BERT",
            "PyTorch",
            "Hugging Face",
            "pytest",
        ],
        github: "https://github.com/Break-Through-Tech/AI-Governance-1B-governed-prompt-gateway",
        featured: true,
    },

    {
        id: 3,
        title: "ImmerBot",
        category: "Mobile Development",
        description:
            "ImmerBot helps intermediate learners and heritage speakers practice a language. I helped build the eight-screen onboarding flow, implemented authentication, and connected the mobile app to the backend.",
        technologies: [
            "React Native",
            "TypeScript",
            "Expo",
            "Python",
            "FastAPI",
            "Supabase",
        ],
        github: "https://github.com/naivydominguez/language-learning-project",
        featured: true,
    },

    {
        id: 4,
        title: "SafeDrive ROS",
        category: "Robotics",
        description:
            "I'm exploring how an autonomous vehicle can use LiDAR readings to decide when to slow down or stop. My first milestone is setting up a ROS 2 simulation for testing collision risk.",
        technologies: ["ROS 2", "Python", "C++", "Docker"],
        github: "https://github.com/naivydominguez/Safedrive-ros",
        featured: false,
        status: "In development",
    },

    {
        id: 5,
        title: "Frutiger Aero Desktop Portfolio",
        category: "Web Development",
        description:
            "I used React to coordinate a simulated login, a timed welcome screen, and a desktop with an original startup chime.",
        technologies: ["React", "JavaScript", "CSS", "Vite"],
        github: "https://github.com/naivydominguez/personal-portfolio",
        featured: false,
    },
];

export default projects;
