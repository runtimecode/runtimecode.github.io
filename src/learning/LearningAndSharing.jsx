import MermaidDiagram from "./MermaidDiagram";
import TopbarSocialLinks from "../TopbarSocialLinks";
import { useEffect, useState } from "react";
import blind75 from "./Blind75/blind75";
import mustSolveSystemDesign from "./Systemdesign/mustSolveSystemDesign";

const BLIND75_PROGRESS_KEY = "runtimecode.blind75-progress.v1";
const SYSTEM_DESIGN_PROGRESS_KEY = "runtimecode.system-design-progress.v1";

const sections = [
  {
    slug: "dsa",
    shortTitle: "DSA",
    title: "Data Structures & Algorithms",
    description:
      "Problem-solving patterns, core data structures, and the trade-offs behind choosing an approach.",
    focusAreas: [
      "Arrays, strings, and hashing",
      "Trees and graphs",
      "Dynamic programming",
      "Complexity and optimization",
    ],
  },
  {
    slug: "system-design",
    shortTitle: "System Design",
    title: "System Design",
    description:
      "Designing reliable, scalable systems by making constraints, architecture, and trade-offs explicit.",
    focusAreas: [
      "Requirements and capacity planning",
      "APIs and data modeling",
      "Distributed systems and caching",
      "Reliability and observability",
    ],
  },
  {
    slug: "lld",
    shortTitle: "LLD",
    title: "Low-Level Design",
    description:
      "Turning requirements into clear object models and maintainable implementations.",
    focusAreas: [
      "Domain modeling",
      "SOLID principles",
      "Design patterns",
      "Extensibility and testability",
    ],
  },
  {
    slug: "aws",
    shortTitle: "AWS",
    title: "AWS Services",
    description:
      "A practical guide to core AWS services: what each one does, when it helps, how its pricing works, and which alternatives overlap.",
    focusAreas: [
      "Compute and application hosting",
      "Networking and API entry points",
      "Storage and databases",
      "Messaging, security, and operations",
    ],
  },
  {
    slug: "must-solve",
    shortTitle: "Must Solve",
    title: "Blind 75",
    description:
      "The essential Blind 75 problem set, organized by topic. Open a problem, reveal the high-level approach, and track your progress.",
    focusAreas: [
      "Arrays and binary",
      "Dynamic programming and graphs",
      "Linked lists, trees, and intervals",
      "Strings, matrix, backtracking, trie, and heap",
    ],
  },
];

function readBlind75Progress() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(BLIND75_PROGRESS_KEY) || "{}");
    return {
      visited: Array.isArray(saved.visited) ? saved.visited : [],
      solved: Array.isArray(saved.solved) ? saved.solved : [],
    };
  } catch (error) {
    return { visited: [], solved: [] };
  }
}

function readSystemDesignProgress() {
  try {
    const saved = JSON.parse(
      window.localStorage.getItem(SYSTEM_DESIGN_PROGRESS_KEY) || "{}"
    );
    return {
      visited: Array.isArray(saved.visited) ? saved.visited : [],
      solved: Array.isArray(saved.solved) ? saved.solved : [],
    };
  } catch (error) {
    return { visited: [], solved: [] };
  }
}

function MustSolveSystemDesign() {
  const [progress, setProgress] = useState(readSystemDesignProgress);

  useEffect(() => {
    window.localStorage.setItem(
      SYSTEM_DESIGN_PROGRESS_KEY,
      JSON.stringify(progress)
    );
  }, [progress]);

  const visitedCount = mustSolveSystemDesign.filter((problem) =>
    progress.visited.includes(problem.id)
  ).length;
  const solvedCount = mustSolveSystemDesign.filter((problem) =>
    progress.solved.includes(problem.id)
  ).length;

  const markVisited = (problemId) => {
    setProgress((current) => ({
      visited: current.visited.includes(problemId)
        ? current.visited
        : [...current.visited, problemId],
      solved: current.solved,
    }));
  };

  const toggleSolved = (problemId) => {
    setProgress((current) => {
      const isSolved = current.solved.includes(problemId);
      return {
        visited: current.visited.includes(problemId)
          ? current.visited
          : [...current.visited, problemId],
        solved: isSolved
          ? current.solved.filter((id) => id !== problemId)
          : [...current.solved, problemId],
      };
    });
  };

  return (
    <section className="system-design-must-solve">
      <p className="section-kicker">Must solve · High interview frequency</p>
      <h2>10 Essential System Design Problems</h2>
      <p className="learning-topic-description">
        Practice these problems in descending interview frequency. Reveal the
        guidance, sketch the architecture, and mark each problem as visited or
        completed.
      </p>

      <div className="system-design-progress" aria-label="System Design progress">
        <div><strong>{visitedCount}</strong><span>Visited</span></div>
        <div><strong>{solvedCount}</strong><span>Solved</span></div>
        <div>
          <strong>{mustSolveSystemDesign.length - solvedCount}</strong>
          <span>Remaining</span>
        </div>
        <div><strong>{mustSolveSystemDesign.length}</strong><span>Total</span></div>
      </div>

      <div className="system-design-must-solve-list">
        {mustSolveSystemDesign.map((problem, index) => {
          const visited = progress.visited.includes(problem.id);
          const solved = progress.solved.includes(problem.id);
          return (
            <article
              className={`system-design-must-solve-card${solved ? " is-solved" : ""}`}
              key={problem.id}
            >
              <div className="blind75-card-heading">
                <div>
                  <p className="blind75-category">
                    {String(index + 1).padStart(2, "0")}
                    {index < 3
                      ? " · Very high frequency"
                      : index < 7
                        ? " · High frequency"
                        : " · Essential"}
                  </p>
                  <h3>{problem.title}</h3>
                </div>
                {(visited || solved) && (
                  <span className="blind75-status">
                    {solved ? "Solved" : "Visited"}
                  </span>
                )}
              </div>
              <p className="blind75-description">{problem.description}</p>
              <details
                className="blind75-guidance"
                onToggle={(event) => {
                  if (event.currentTarget.open) markVisited(problem.id);
                }}
              >
                <summary>High-level guidance</summary>
                <p>{problem.guidance}</p>
              </details>
              <div className="blind75-actions">
                <button
                  className={solved ? "blind75-done is-done" : "blind75-done"}
                  type="button"
                  aria-pressed={solved}
                  onClick={() => toggleSolved(problem.id)}
                >
                  {solved ? "Solved ✓" : "Mark done"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function MustSolveBlind75() {
  const [progress, setProgress] = useState(readBlind75Progress);

  useEffect(() => {
    window.localStorage.setItem(BLIND75_PROGRESS_KEY, JSON.stringify(progress));
  }, [progress]);

  const visitedCount = progress.visited.filter((id) =>
    blind75.some((problem) => problem.id === id)
  ).length;
  const solvedCount = progress.solved.filter((id) =>
    blind75.some((problem) => problem.id === id)
  ).length;
  const remainingCount = blind75.length - solvedCount;

  const markVisited = (problemId) => {
    setProgress((current) => ({
      ...current,
      visited: current.visited.includes(problemId)
        ? current.visited
        : [...current.visited, problemId],
    }));
  };

  const toggleSolved = (problemId) => {
    setProgress((current) => {
      const isSolved = current.solved.includes(problemId);
      return {
        visited: current.visited.includes(problemId)
          ? current.visited
          : [...current.visited, problemId],
        solved: isSolved
          ? current.solved.filter((id) => id !== problemId)
          : [...current.solved, problemId],
      };
    });
  };

  return (
    <section className="blind75-section">
      <p className="section-kicker">Essential problem set</p>
      <h2>Blind 75</h2>
      <p className="learning-topic-description">
        Ordered by commonly observed interview frequency across major companies,
        with the most frequently asked patterns first. Open the LeetCode link to
        mark a problem visited, and select Done after solving it.
      </p>

      <div className="blind75-progress" aria-label="Blind 75 progress">
        <div><strong>{visitedCount}</strong><span>Visited</span></div>
        <div><strong>{solvedCount}</strong><span>Solved</span></div>
        <div><strong>{remainingCount}</strong><span>Remaining</span></div>
        <div><strong>{blind75.length}</strong><span>Total</span></div>
      </div>

      <div className="blind75-list">
        {blind75.map((problem, index) => {
          const visited = progress.visited.includes(problem.id);
          const solved = progress.solved.includes(problem.id);
          return (
            <article
              className={`blind75-card${solved ? " is-solved" : ""}`}
              key={problem.id}
            >
              <div className="blind75-card-heading">
                <div>
                  <p className="blind75-category">
                    {String(index + 1).padStart(2, "0")} · {problem.category}
                    {index < 20 ? " · Very high frequency" : index < 45 ? " · High frequency" : " · Essential"}
                  </p>
                  <h3>{problem.title}</h3>
                </div>
                {(visited || solved) && (
                  <span className="blind75-status">
                    {solved ? "Solved" : "Visited"}
                  </span>
                )}
              </div>
              <p className="blind75-description">{problem.description}</p>
              <details className="blind75-guidance">
                <summary>High-level guidance</summary>
                <p>{problem.guidance}</p>
              </details>
              <div className="blind75-actions">
                <a
                  className="blind75-leetcode-link"
                  href={problem.url}
                  rel="noopener noreferrer"
                  target="_blank"
                  onClick={() => markVisited(problem.id)}
                >
                  Solve on LeetCode <span aria-hidden="true">↗</span>
                </a>
                <button
                  className={solved ? "blind75-done is-done" : "blind75-done"}
                  type="button"
                  aria-pressed={solved}
                  onClick={() => toggleSolved(problem.id)}
                >
                  {solved ? "Solved ✓" : "Mark done"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function LearningAndSharing({
  contentByTopic,
  topicSlug = "dsa",
  contentSlug,
  showManageButton,
}) {
  const activeSection = sections.find((section) => section.slug === topicSlug) || sections[0];
  const content = (contentByTopic[activeSection.slug] || []).filter(
    (item) => item.visible !== false
  );
  const selectedContent = contentSlug
    ? content.find((item) => item.slug === contentSlug && item.visible !== false)
    : null;

  return (
    <div className="portfolio-shell learning-sharing-page">
      <header className="site-topbar">
        <a className="site-wordmark" href="#top">Prabhat Kumar</a>
        <nav className="topbar-links" aria-label="Main navigation">
          {showManageButton && (
            <a className="article-nav-link" href="#learning-admin">Manage</a>
          )}
          <a className="article-nav-link" href="#top">Homepage</a>
          <a className="topbar-guide-link" href="#working-with-me">Working with me</a>
          <TopbarSocialLinks />
        </nav>
      </header>

      <main className="learning-sharing-content" id="top">
        <section className="content-panel learning-sharing-intro">
          <a className="article-breadcrumb" href="#top">← Homepage</a>
          <p className="section-kicker">Learn in public</p>
          <h1>Learning &amp; sharing</h1>
          <p>
            A growing collection of problem walkthroughs and design explorations.
            Each topic has its own library, so new notes can be added over time.
          </p>
        </section>

        <div className="learning-sharing-layout">
          <nav className="learning-sharing-nav content-panel" aria-label="Learning topics">
            <p className="section-kicker">Explore topics</p>
            {sections.map((section) => (
              <a
                aria-current={activeSection.slug === section.slug ? "page" : undefined}
                className={
                  activeSection.slug === section.slug
                    ? "learning-topic-link is-active"
                    : "learning-topic-link"
                }
                href={`#learning-sharing/${section.slug}`}
                key={section.slug}
              >
                {section.shortTitle}
              </a>
            ))}
          </nav>

          <section className="content-panel learning-topic-content">
            {selectedContent ? (
              <>
                <a
                  className="article-breadcrumb"
                  href={`#learning-sharing/${activeSection.slug}`}
                >
                  ← All {activeSection.shortTitle} content
                </a>
                <p className="section-kicker">{selectedContent.type}</p>
                <h2 className="learning-entry-title">{selectedContent.title}</h2>
                <p className="learning-topic-description">{selectedContent.summary}</p>
                {selectedContent.overviewDiagram && (
                  <div className="learning-code-list">
                    <MermaidDiagram
                      source={selectedContent.overviewDiagram.code}
                      title={selectedContent.overviewDiagram.title}
                    />
                  </div>
                )}
                {selectedContent.componentGroups && (
                  <section
                    aria-label={
                      selectedContent.componentCatalogTitle ||
                      "System design component catalog"
                    }
                    className="learning-component-catalog"
                  >
                    <div className="learning-catalog-heading">
                      <p className="section-kicker">Architecture toolbox</p>
                      <h3>
                        {selectedContent.componentCatalogTitle ||
                          "Common building blocks"}
                      </h3>
                      <p>
                        {selectedContent.componentCatalogDescription ||
                          "These are options, not a required checklist. Choose based on the system's needs and the team's ability to operate them."}
                      </p>
                    </div>
                    {selectedContent.componentGroups.map((group) => (
                      <section className="learning-component-group" key={group.title}>
                        <h4>{group.title}</h4>
                        <div className="learning-component-grid">
                          {group.components.map((component) => (
                            <article
                              className="learning-component-card"
                              key={component.name}
                            >
                              <h5>{component.name}</h5>
                              <p>{component.description}</p>
                              {component.why && (
                                <p>
                                  <strong>Why use it:</strong> {component.why}
                                </p>
                              )}
                              {component.cost && (
                                <p>
                                  <strong>Cost drivers:</strong> {component.cost}
                                </p>
                              )}
                              {(component.overlap || component.decision) && (
                                <p className="learning-component-decision">
                                  <strong>
                                    {component.overlap ? "Compare:" : "Design note:"}
                                  </strong>{" "}
                                  {component.overlap || component.decision}
                                </p>
                              )}
                              {component.links?.length > 0 && (
                                <p className="learning-component-links">
                                  {component.links.map((link, index) => (
                                    <span key={link.url}>
                                      {index > 0 && " · "}
                                      <a
                                        href={link.url}
                                        rel="noopener noreferrer"
                                        target="_blank"
                                      >
                                        {link.label}
                                      </a>
                                    </span>
                                  ))}
                                </p>
                              )}
                            </article>
                          ))}
                        </div>
                      </section>
                    ))}
                  </section>
                )}
                {selectedContent.sections.map((item) => (
                  <article className="learning-entry-section" key={item.heading}>
                    <h3>{item.heading}</h3>
                    <p>{item.body}</p>
                  </article>
                ))}
                {selectedContent.codeSamples?.length > 0 && (
                  <div className="learning-code-list">
                    {selectedContent.codeSamples.map((sample) => (
                      sample.language.toLowerCase() === "mermaid" ? (
                        <MermaidDiagram
                          key={sample.title}
                          source={sample.code}
                          title={sample.title}
                        />
                      ) : (
                        <section className="learning-code-block" key={sample.title}>
                          <div>
                            <h3>{sample.title}</h3>
                            <span>{sample.language}</span>
                          </div>
                          <pre><code>{sample.code}</code></pre>
                        </section>
                      )
                    ))}
                  </div>
                )}
                {selectedContent.updatedAt && (
                  <time
                    className="learning-entry-updated"
                    dateTime={selectedContent.updatedAt}
                  >
                    Updated{" "}
                    {new Date(`${selectedContent.updatedAt.slice(0, 10)}T00:00:00`).toLocaleDateString(
                      "en",
                      { year: "numeric", month: "long", day: "numeric" }
                    )}
                  </time>
                )}
              </>
            ) : activeSection.slug === "must-solve" ? (
              <MustSolveBlind75 />
            ) : (
              <>
                <p className="section-kicker">Learning area</p>
                <h2 id={`learning-${activeSection.slug}-title`}>{activeSection.title}</h2>
                <p className="learning-topic-description">{activeSection.description}</p>

                {activeSection.slug === "system-design" && (
                  <MustSolveSystemDesign />
                )}

                <div className="learning-focus-block">
                  <h3>Focus areas</h3>
                  <ul>
                    {activeSection.focusAreas.map((area) => (
                      <li key={area}>{area}</li>
                    ))}
                  </ul>
                </div>

                <div className="learning-updates">
                  <div className="learning-updates-heading">
                    <h3>Content</h3>
                    <span>
                      {content.length} {content.length === 1 ? "item" : "items"}
                    </span>
                  </div>
                  {content.length > 0 ? (
                    <div className="learning-update-list">
                      {content.map((item) => (
                        <article className="learning-update-card" key={item.slug}>
                          <p className="article-idea-category">{item.type}</p>
                          <h4>{item.title}</h4>
                          <p>{item.summary}</p>
                          <a
                            className="article-card-link"
                            href={`#/learning/${activeSection.slug}/${item.slug}`}
                          >
                            Read more <span aria-hidden="true">↗</span>
                          </a>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <p className="learning-updates-empty">
                      Content for this area will be added here.
                    </p>
                  )}
                </div>
              </>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default LearningAndSharing;
