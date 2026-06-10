import React from "react";
import profilePic from "./assets/kishan.jpg";
function App() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "REST API",
    "Python",
    "Git",
    "GitHub",
  ];

  return (
    <div className="bg-gray-900 text-white min-h-screen">

{/* Hero Section */}
<section className="text-center py-16">

  <img
    src={profilePic}
    alt="Kishan Kumar"
    className="w-32 h-32 md:w-48 md:h-48 rounded-full mx-auto border-4 border-blue-500 object-cover mt-4 mb-8"
  />

  <h1 className="text-5xl font-bold">Kishan Kumar</h1>

  <p className="text-xl text-gray-300 mt-4">
    Full Stack Web Developer
  </p>

  <div className="flex justify-center gap-4 mt-6 flex-wrap">
    <a
      href="https://github.com/Kishan-kumar123"
      target="_blank"
      rel="noopener noreferrer"
      className="bg-gray-800 px-5 py-3 rounded-lg hover:bg-gray-700"
    >
      GitHub
    </a>

    <a
      href="https://www.linkedin.com/in/kishan-kumar-26aa13296/"
      target="_blank"
      rel="noopener noreferrer"
      className="bg-blue-600 px-5 py-3 rounded-lg hover:bg-blue-700"
    >
      LinkedIn
    </a>


  </div>

</section>

      {/* About */}
      <section className="max-w-5xl mx-auto px-5 py-12">
        <h2 className="text-3xl font-bold mb-5">About Me</h2>

        <p className="text-gray-300 leading-8">
          I am a B.Tech Computer Science Engineering student at ABES Engineering
          College with a strong interest in Full Stack Web Development. I have
          experience building web applications using React.js, Node.js,
          Express.js, MongoDB, JavaScript and Tailwind CSS.
        </p>
      </section>

      {/* Education */}
      <section className="max-w-5xl mx-auto px-5 py-12">
        <h2 className="text-3xl font-bold mb-5">Education</h2>

        <div className="space-y-4">
          <div className="bg-gray-800 p-5 rounded-xl">
            <h3 className="font-semibold text-xl">
              B.Tech - Computer Science Engineering
            </h3>
            <p>ABES Engineering College</p>
            <p>2023 - 2027</p>
          </div>

          <div className="bg-gray-800 p-5 rounded-xl">
            <h3 className="font-semibold text-xl">
              Senior Secondary (Class XII)
            </h3>
            <p>CBSE Board</p>
            <p>2022</p>
            
          </div>

          <div className="bg-gray-800 p-5 rounded-xl">
            <h3 className="font-semibold text-xl">
              Secondary (Class X)
            </h3>
            <p>CBSE Board</p>
            <p>2020</p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="max-w-5xl mx-auto px-5 py-12">
        <h2 className="text-3xl font-bold mb-5">Skills</h2>

        <div className="flex flex-wrap gap-4">
          {skills.map((skill) => (
            <span
              key={skill}
              className="bg-blue-600 px-4 py-2 rounded-lg"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

 
{/* Projects */}
<section className="max-w-5xl mx-auto px-5 py-12">
  <h2 className="text-3xl font-bold mb-5">Projects</h2>

  <div className="grid md:grid-cols-2 gap-6">

    {/* AI InterviewAce */}
    <div className="bg-gray-800 p-6 rounded-xl">
      <h3 className="text-2xl font-semibold">
        InterviewAce
      </h3>

      <p className="text-gray-300 mt-3">
        AI-powered interview preparation platform featuring
        AI mock interviews, coding practice, aptitude tests,
        ATS Resume Analyzer, coding contests, and leaderboard
        functionality.
      </p>

      <p className="mt-3 text-blue-400">
        React.js • Node.js • Express.js • MongoDB • Tailwind CSS
      </p>

      <a
        href="https://github.com/Kishan-kumar123/Ai-interview"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-4 text-blue-400 hover:underline"
      >
        View Project →
      </a>
    </div>

    {/* Bubble Game */}
    <div className="bg-gray-800 p-6 rounded-xl">
      <h3 className="text-2xl font-semibold">
        Bubble Game
      </h3>

      <p className="text-gray-300 mt-3">
        Interactive browser game built using HTML, CSS, and
        JavaScript. Features score tracking, timer functionality,
        random bubble generation, and dynamic UI updates.
      </p>

      <p className="mt-3 text-blue-400">
        HTML • CSS • JavaScript
      </p>

      <a
        href="https://github.com/Kishan-kumar123/Bubble-game"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-4 text-blue-400 hover:underline"
      >
        View Project →
      </a>
    </div>

  </div>
</section>

{/* Achievements */}
<section className="max-w-5xl mx-auto px-5 py-12">
  <h2 className="text-3xl font-bold mb-5">Achievements</h2>

  <div className="grid md:grid-cols-2 gap-6">

    <div className="bg-gray-800 p-6 rounded-xl">
      <h3 className="text-xl font-semibold">
        Gold Medal - 100m Relay Race
      </h3>

      <p className="text-gray-300 mt-2">
        Sports Club, ABESEC
      </p>

      <a
        href="https://www.dropbox.com/scl/fi/4ko58ghrx08hmwym8f2hw/Screenshot_20260610-224539.png?rlkey=8kam655ki34bhaq9irt49nyce&raw=1"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-4 bg-yellow-600 px-4 py-2 rounded-lg hover:bg-yellow-700"
      >
        View Achievement
      </a>
    </div>

    <div className="bg-gray-800 p-6 rounded-xl">
      <h3 className="text-xl font-semibold">
        National Theatre Fest Participant
      </h3>

      <p className="text-gray-300 mt-2">
        Chitkara University
      </p>

      <a
        href="https://www.dropbox.com/scl/fi/i6sn47tsuszf8r2qt0meb/IMG_20260610_224435924.jpg?rlkey=w2fzdhiq8tgo1cqkz5c68zjsu&raw=1"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-4 bg-yellow-600 px-4 py-2 rounded-lg hover:bg-yellow-700"
      >
        View Achievement
      </a>
    </div>

  </div>
</section>


{/* Certifications */}
<section className="max-w-5xl mx-auto px-5 py-12">
  <h2 className="text-3xl font-bold mb-5">Certifications</h2>

  <div className="grid md:grid-cols-2 gap-6">

    <div className="bg-gray-800 p-6 rounded-xl">
      <h3 className="text-xl font-semibold">Python Essentials 1</h3>
      <p className="text-gray-300 mt-2">Cisco Networking Academy</p>
      <p className="text-gray-400">29 March 2026</p>

      <a
        href="https://www.dropbox.com/scl/fi/ezxcdpgxgf2l3y4pmxeta/Screenshot_20260610-222831.png?rlkey=wag8g2jr3czs71bb89donktwf&st=x7adm113&raw=1"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-4 bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        View Certificate
      </a>
    </div>

    <div className="bg-gray-800 p-6 rounded-xl">
      <h3 className="text-xl font-semibold">Python Essentials 2</h3>
      <p className="text-gray-300 mt-2">Cisco Networking Academy</p>
      <p className="text-gray-400">30 March 2026</p>

      <a
        href="https://www.dropbox.com/scl/fi/dmzkcwnel8951pvx86x3z/Screenshot_20260610-222849.png?rlkey=oeo75acznajpfaxkr8dqtav3m&st=lby7pmzj&raw=1"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-4 bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        View Certificate
      </a>
    </div>

    <div className="bg-gray-800 p-6 rounded-xl">
      <h3 className="text-xl font-semibold">
        Introduction to Cybersecurity
      </h3>

      <p className="text-gray-300 mt-2">
        Cisco Networking Academy
      </p>

      <p className="text-gray-400">
        28 March 2026
      </p>

      <a
        href="https://www.dropbox.com/scl/fi/yrxs5xhd8pkq4j08ce094/Screenshot_20260610-222819.png?rlkey=rgx3vp2ew3875nchh3b2tz7vt&st=koi1dpz3&raw=1"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-4 bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        View Certificate
      </a>
    </div>

  </div>
</section>

      {/* Contact */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>

        <div className="bg-gray-800 p-6 rounded-xl">
          <p>📧 kishanbarnwal002@gmail.com</p>
          <p>📞 +91 7488963989</p>
          <p>📍 Ghaziabad, Uttar Pradesh</p>
        </div>
      </section>

      <footer className="text-center py-8 border-t border-gray-700">
        <p>© 2026 Kishan Kumar. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;