import { useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Github,
  GraduationCap,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  lessonSections,
  memoryHooks,
  quizQuestions,
  riskCards,
  screenshotGuides,
} from "./data/lesson";

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

function App() {
  const [activeSection, setActiveSection] = useState(lessonSections[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const selected = useMemo(
    () =>
      lessonSections.find((section) => section.id === activeSection) ??
      lessonSections[0],
    [activeSection],
  );

  const score = quizQuestions.reduce(
    (total, question) =>
      answers[question.id] === question.answer ? total + 1 : total,
    0,
  );
  const answeredCount = Object.keys(answers).length;

  return (
    <main>
      <section className="hero">
        <nav className="topbar" aria-label="页面导航">
          <a href="#roadmap">学习路线</a>
          <a href="#screenshots">界面导览</a>
          <a href="#quiz">选择题练习</a>
          <a href="#safety">安全边界</a>
        </nav>

        <div className="heroGrid">
          <div className="heroCopy">
            <p className="kicker">
              <Sparkles size={16} />
              Codex App Beginner Workbench
            </p>
            <h1>
              <span>把 Codex App</span>
              <span>讲给第一次</span>
              <span>打开它的人听</span>
            </h1>
            <p className="lead">
              一个温和、专业、可互动的入门网页。用真实截图、手绘图和小练习，
              帮小白理解 Codex 不只是聊天框，而是能进入工作现场的 AI 工作台。
            </p>
            <div className="heroActions">
              <a className="primaryButton" href="#quiz">
                开始自测 <ArrowRight size={18} />
              </a>
              <a className="ghostButton" href="#screenshots">
                看真实界面
              </a>
            </div>
          </div>
          <figure className="heroArt">
            <img
              src={asset("assets/illustrations/01-workbench-overview.png")}
              alt="日式手绘风 AI 工作台总览"
            />
          </figure>
        </div>
      </section>

      <section className="memoryBand" aria-label="三个记忆锚点">
        {memoryHooks.map((hook) => (
          <article key={hook}>
            <CheckCircle2 size={18} />
            <p>{hook}</p>
          </article>
        ))}
      </section>

      <section className="sectionShell" id="roadmap">
        <div className="sectionHeading">
          <p>Learning Path</p>
          <h2>按低风险顺序认识 Codex</h2>
        </div>

        <div className="lessonLayout">
          <div className="lessonTabs" role="tablist" aria-label="课程章节">
            {lessonSections.map((section) => (
              <button
                key={section.id}
                className={section.id === activeSection ? "active" : ""}
                onClick={() => setActiveSection(section.id)}
                type="button"
              >
                <span>{section.eyebrow}</span>
                {section.title}
                <ChevronRight size={16} />
              </button>
            ))}
          </div>

          <article className="lessonCard">
            <img src={asset(selected.illustration)} alt={selected.title} />
            <div>
              <p className="kicker">{selected.eyebrow}</p>
              <h3>{selected.title}</h3>
              <p>{selected.summary}</p>
              <ul>
                {selected.checkpoints.map((checkpoint) => (
                  <li key={checkpoint}>{checkpoint}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className="sectionShell screenshots" id="screenshots">
        <div className="sectionHeading">
          <p>Real Screens</p>
          <h2>用真实截图对照理解</h2>
        </div>
        <div className="screenshotGrid">
          {screenshotGuides.map((item) => (
            <figure key={item.image} className="screenshotCard">
              <img src={asset(item.image)} alt={item.title} loading="lazy" />
              <figcaption>
                <strong>{item.title}</strong>
                <span>{item.note}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="sectionShell quizShell" id="quiz">
        <div className="sectionHeading">
          <p>Practice</p>
          <h2>选择题练习：你真的会安全上手了吗？</h2>
        </div>
        <div className="quizHeader">
          <div>
            <GraduationCap size={22} />
            <strong>
              已答 {answeredCount}/{quizQuestions.length}，当前得分 {score}
            </strong>
          </div>
          <button type="button" onClick={() => setAnswers({})}>
            重新练习
          </button>
        </div>
        <div className="quizList">
          {quizQuestions.map((question, index) => {
            const selectedAnswer = answers[question.id];
            return (
              <article className="questionCard" key={question.id}>
                <p className="questionIndex">Q{index + 1}</p>
                <h3>{question.question}</h3>
                <div className="options">
                  {question.options.map((option, optionIndex) => {
                    const isPicked = selectedAnswer === optionIndex;
                    const isCorrect = question.answer === optionIndex;
                    const showResult = selectedAnswer !== undefined;
                    return (
                      <button
                        key={option}
                        type="button"
                        className={[
                          isPicked ? "picked" : "",
                          showResult && isCorrect ? "correct" : "",
                          showResult && isPicked && !isCorrect ? "wrong" : "",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                        onClick={() =>
                          setAnswers((current) => ({
                            ...current,
                            [question.id]: optionIndex,
                          }))
                        }
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
                {selectedAnswer !== undefined && (
                  <p className="explanation">{question.explanation}</p>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="sectionShell safety" id="safety">
        <div className="sectionHeading">
          <p>Safety</p>
          <h2>权限越大，越要说清边界</h2>
        </div>
        <div className="riskGrid">
          {riskCards.map((card) => (
            <article className="riskCard" key={card.title}>
              <span>{card.level}</span>
              <ShieldCheck size={24} />
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <blockquote>{card.prompt}</blockquote>
            </article>
          ))}
        </div>
      </section>

      <section className="finalPanel">
        <img
          src={asset("assets/illustrations/08-clean-demo-project.png")}
          alt="完成第一个干净演示项目"
        />
        <div>
          <p className="kicker">
            <Github size={16} />
            GitHub Ready
          </p>
          <h2>这不是按钮说明书，而是一条安全上手路线</h2>
          <p>
            先用低风险任务建立信心，再学习插件、自动化、Git 和电脑操控。
            对小白来说，最重要的不是一口气学完所有入口，而是知道什么时候该慢一点。
          </p>
        </div>
      </section>
    </main>
  );
}

export default App;
