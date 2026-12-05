import styles from "./About.module.css";
import profilePic from "../../assets/images/profile-pic.png";

const techStack = [
  {
    label: "Core Stack",
    items: ["JavaScript", "TypeScript", "React", "Stencil.js", "Web Components"],
  },
  {
    label: "Styling & UI",
    items: ["CSS", "Sass", "Tailwind", "Bootstrap", "Figma"],
  },
  {
    label: "Backend & Data",
    items: ["Node.js", "Express.js", "MongoDB", "SQL"],
  },
  {
    label: "Tools",
    items: ["Git", "Vite", "Storybook", "GitHub Actions"],
  },
];

const About = () => {
  return (
    <div className={styles.container}>
      <div className={styles.contentWrapper}>
        <div className={styles.imgWrapper}>
          <img src={profilePic} alt="profile picture" />
        </div>

        <div className={styles.textWrapper}>
          <h2>Hi, I'm Tisho</h2>
          <p>
            My name is Tihomir Yanchev, but everyone calls me Tisho. I'm a
            frontend developer living in Klagenfurt, Austria, and this is the
            story of how I got here.
          </p>

          <h2>How it started</h2>
          <p>
            I wrote my first line of HTML in July 2020, picked up CSS that
            October, and started JavaScript in February 2021. There weren't
            many jobs for vanilla JavaScript, so I decided to learn a
            framework. In 2022 I discovered React and fell in love with it. From
            that moment, becoming a React developer was my dream.
          </p>

          <h2>A dream that almost came true</h2>
          <p>
            A few months later, I was hired by an Australian company as a fully
            remote React developer, exactly the position I had been working
            towards. But the day after I sent back my signed contract, the war
            in Ukraine began, and the company had to cancel my employment.
          </p>

          <h2>The application I almost didn't send</h2>
          <p>
            After months of searching, I stumbled on a job board I had never
            seen before, with only a few listings. One was from Infineon,
            asking for 3+ years of experience. I had zero. I clicked "apply"
            anyway, but the form required registration, it was late, and I
            closed the browser and went to sleep. The next day it seemed
            pointless, so I forgot about it.
          </p>
          <p>
            Weeks later, I got an email reminding me that my application was
            unfinished. My cursor hovered over the delete button. In the end, I
            decided to complete it and send it.
          </p>
          <p>
            More than a month later, I got an invitation to an interview. I had
            forgotten the whole thing and wasn't even sure which company it
            was. They told me the job was in Klagenfurt, Austria, and that I
            would have to relocate. I had never heard of Klagenfurt and had no
            plans to move to Austria, but I said, "Sure."
          </p>
          <p>
            After a second interview with HR, I waited. Almost a month later, on
            an ordinary afternoon, my phone rang with an Austrian number. I
            knew immediately who it was. The first words I heard were: "Tisho,
            I have good news for you!"
          </p>
          <p>
            That's how I ended up in Klagenfurt, working for Infineon
            Technologies, where I've now been for four and a half years.
          </p>

          <h2>What I do today</h2>
          <p>
            My job title is Web Frontend Developer, but my role has grown well
            beyond that. When I started, I was responsible for supporting and
            developing the company's newly formed Digital Design System. Over
            four years it became mandatory for all internal and external
            applications, used by hundreds of teams. Along the way I became an
            unofficial team lead: I mentor new team members and act as the
            bridge between design, development and customers.
          </p>
          <p>
            I've also joined several interdisciplinary teams, supported
            full-stack applications, and designed and built the new centralized
            design system home app from scratch.
          </p>
          <p>
            I've gained deep experience in frontend development, web
            components, Stencil.js and Git, but my passion for React is still
            alive. I keep building React applications at home in my free time,
            and this website is one of them.
          </p>
          <h2>Tech stack</h2>
          {techStack.map((group) => (
            <div key={group.label} className={styles.stackGroup}>
              <h3>{group.label}</h3>
              <ul className={styles.tags}>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;