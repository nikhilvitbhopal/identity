(function () {
  const PORTFOLIO_DATA = {
    subject: {
      id: "A-34",
      name: "NIKHIL.SHARMA",
      //inceptDate: "27/05/2003",
      function: "DESIGNER + DEVELOPER",
      mentalState: "UNSTABLE (CREATIVE)",
      location: "CONFIDENTIAL",
      threatLevel: "★★★",
      specialSkills: ["Ps", "Ai", "Figma", "HTML/CSS", "JavaScript", "React"],
    },
    bio: `
Designation: Nikhil Sharma. Creative technologist operating at the intersection of design and development.
Specializes in building interfaces that do not feel like interfaces.
Currently: available for missions.
Previous targets: [REDACTED].
    `.trim(),
    skills: [
      { category: "DESIGN", items: ["UI/UX", "Brand Identity", "Motion Graphics", "Figma", "Adobe Suite"] },
      { category: "FRONTEND", items: ["HTML5", "CSS3", "JavaScript ES6+", "React", "GSAP"] },
      { category: "TOOLS", items: ["Git", "Webpack", "VS Code", "Vercel", "Notion"] },
      { category: "SOFT OPS", items: ["Client Communication", "Project Scoping", "Rapid Prototyping"] },
    ],
    projects: [
      {
        id: "PRJ-001",
        name: "PROJECT NIGHTFALL",
        type: "Web App",
        stack: ["React", "Node.js", "MongoDB"],
        status: "DEPLOYED",
        description: "A real-time dashboard for tracking creative project timelines.",
        url: "https://yourproject.com",
        year: "2025",
      },
      {
        id: "PRJ-002",
        name: "BRAND GENESIS",
        type: "Brand Identity",
        stack: ["Figma", "Adobe Illustrator"],
        status: "COMPLETED",
        description: "Full visual identity system for a tech startup - logo, system, guidelines.",
        url: "https://behance.net/yourusername",
        year: "2025",
      },
      {
        id: "PRJ-003",
        name: "SPECTER UI",
        type: "Interface System",
        stack: ["HTML", "CSS", "JavaScript"],
        status: "ACTIVE",
        description: "A modular command-driven interface language for experimental portfolios.",
        url: "https://example.com",
        year: "2026",
      },
    ],
    experience: [
      {
        role: "UI/UX DESIGNER",
        org: "[COMPANY NAME]",
        period: "2024 - PRESENT",
        notes: "Designed and shipped 12+ features across web and mobile platforms.",
      },
      {
        role: "FRONTEND DEVELOPER",
        org: "[STUDIO NAME]",
        period: "2022 - 2024",
        notes: "Built responsive client-facing interfaces and motion systems.",
      },
    ],
    contact: {
      email: "nikhil.vitbhopal@gmail.com",
      github: "https://github.com/nikhilvitbhopal",
      linkedin: "https://www.linkedin.com/in/nikhil-sharma-b309713a2/",
      availableFor: ["Freelance Projects", "Full-Time Roles", "Collaborations"],
    },
  };

  const SKILL_LEVELS = {
    "UI/UX": 92,
    "Brand Identity": 84,
    "Motion Graphics": 72,
    Figma: 90,
    "Adobe Suite": 78,
    HTML5: 98,
    CSS3: 97,
    "JavaScript ES6+": 89,
    React: 84,
    GSAP: 68,
    Git: 86,
    Webpack: 66,
    "VS Code": 95,
    Vercel: 79,
    Notion: 72,
    "Client Communication": 91,
    "Project Scoping": 85,
    "Rapid Prototyping": 88,
  };

  function levelFor(item) {
    return SKILL_LEVELS[item] ?? 70;
  }

  function barFor(level, width = 10) {
    const filled = Math.round((level / 100) * width);
    return `${"█".repeat(filled)}${"░".repeat(width - filled)}`;
  }

  function helpText() {
    return [
      "╔══════════════════════════════════════════╗",
      "║  AVAILABLE COMMANDS - SUBJECT A-34      ║",
      "╠══════════════════════════════════════════╣",
      "║  whoami      - Subject identification    ║",
      "║  skills      - Abilities and tech stack  ║",
      "║  projects    - View classified projects  ║",
      "║  project [id]- Inspect a single project   ║",
      "║  experience  - Operational history       ║",
      "║  contact     - Establish communication    ║",
      "║  download    - Export resume PDF          ║",
      "║  clear       - Clear terminal output      ║",
      "║  glitch      - ???                        ║",
      "║  help        - Show this menu             ║",
      "╚══════════════════════════════════════════╝",
    ].join("\n");
  }

  function subjectText() {
    const s = PORTFOLIO_DATA.subject;
    return [
      `NAME ............... ${s.name}`,
      `INCEPT DATE ........ ${s.inceptDate}`,
      `FUNCTION ........... ${s.function}`,
      `STATE .............. ${s.mentalState}`,
      `LOCATION ........... ${s.location}`,
      `THREAT LEVEL ....... ${s.threatLevel}`,
      `SPECIAL SKILLS ..... ${s.specialSkills.join(", ")}`,
      "",
      PORTFOLIO_DATA.bio,
    ].join("\n");
  }

  function skillsText() {
    const lines = [];
    PORTFOLIO_DATA.skills.forEach((group) => {
      lines.push(`[${group.category}]`);
      group.items.forEach((item) => {
        const level = levelFor(item);
        lines.push(`  ${item.padEnd(18, " ")} ${barFor(level)} ${String(level).padStart(3, " ")}%`);
      });
      lines.push("");
    });
    return lines.join("\n").trimEnd();
  }

  function projectsTable() {
    const rows = PORTFOLIO_DATA.projects.map((project) => [
      project.id,
      project.name,
      project.type,
      project.status,
      project.year,
    ]);

    const widths = [8, 24, 18, 14, 6];
    const header = ["ID", "NAME", "TYPE", "STATUS", "YEAR"];

    const formatRow = (cells) =>
      cells
        .map((cell, index) => String(cell).padEnd(widths[index], " "))
        .join("  ")
        .trimEnd();

    const out = [formatRow(header), formatRow(["".padEnd(2, "─"), "".padEnd(4, "─"), "".padEnd(4, "─"), "".padEnd(4, "─"), "".padEnd(2, "─")])];
    rows.forEach((row) => out.push(formatRow(row)));
    out.push("", "Use: project [id] for full details");
    return out.join("\n");
  }

  function projectText(project) {
    return [
      `ID ............ ${project.id}`,
      `NAME ........... ${project.name}`,
      `TYPE ........... ${project.type}`,
      `STATUS ......... ${project.status}`,
      `YEAR ........... ${project.year}`,
      `STACK .......... ${project.stack.join(", ")}`,
      "",
      project.description,
    ].join("\n");
  }

  function experienceText() {
    return PORTFOLIO_DATA.experience
      .map(
        (item) =>
          [
            `${item.period}`,
            `${item.role} @ ${item.org}`,
            `${item.notes}`,
          ].join("\n")
      )
      .join("\n\n");
  }

  function contactText() {
    const c = PORTFOLIO_DATA.contact;
    return [
      `EMAIL ...... ${c.email}`,
      `GITHUB ..... ${c.github}`,
      `LINKEDIN ... ${c.linkedin}`,
      `BEHANCE .... ${c.behance}`,
      "",
      `AVAILABLE FOR: ${c.availableFor.join(" | ")}`,
    ].join("\n");
  }

  function createProjectCard(project) {
    const block = window.appendOutputBlock({ type: "card", color: "cyan" });
    const title = document.createElement("div");
    title.className = "output-title";
    block.appendChild(title);

    const body = document.createElement("pre");
    body.className = "project-card";
    block.appendChild(body);

    const details = [
      `ID ............ ${project.id}`,
      `TYPE .......... ${project.type}`,
      `STATUS ........ ${project.status}`,
      `YEAR .......... ${project.year}`,
      `STACK ......... ${project.stack.join(", ")}`,
      "",
      project.description,
    ].join("\n");

    window.typewrite(title, project.name, 16, () => {
      block.appendChild(document.createElement("div")).className = "spacer";
      window.typewrite(body, details, 12, () => {
        const linkRow = document.createElement("div");
        linkRow.className = "link-row";
        const label = document.createElement("span");
        label.textContent = "LINK:";
        label.className = "muted";
        const link = document.createElement("a");
        link.href = project.url;
        link.target = "_blank";
        link.rel = "noreferrer";
        link.className = "link-chip";
        link.textContent = "[ OPEN LINK ]";
        link.setAttribute("aria-label", `Open ${project.name}`);
        linkRow.append(label, link);
        block.appendChild(linkRow);
      });
    });

    return block;
  }

  function createContactCard() {
    const block = window.appendOutputBlock({ type: "card", color: "cyan" });
    const title = document.createElement("div");
    title.className = "output-title";
    block.appendChild(title);

    const body = document.createElement("pre");
    body.className = "project-card";
    block.appendChild(body);

    window.typewrite(title, "TRANSMISSION OPEN", 14, () => {
      window.typewrite(body, contactText(), 10, () => {
        const row = document.createElement("div");
        row.className = "link-row";

        const links = [
          ["mailto:" + PORTFOLIO_DATA.contact.email, "MAIL"],
          ["https://" + PORTFOLIO_DATA.contact.github, "GITHUB"],
          ["https://" + PORTFOLIO_DATA.contact.linkedin, "LINKEDIN"],
          ["https://" + PORTFOLIO_DATA.contact.behance, "BEHANCE"],
        ];

        links.forEach(([href, label]) => {
          const a = document.createElement("a");
          a.href = href;
          a.target = href.startsWith("mailto:") ? "_self" : "_blank";
          a.rel = "noreferrer";
          a.className = "link-chip";
          a.textContent = `[ ${label} ]`;
          a.setAttribute("aria-label", `Open ${label}`);
          row.appendChild(a);
        });

        block.appendChild(row);
      });
    });

    return block;
  }

  function createExperienceCard() {
    const block = window.appendOutputBlock({ type: "card", color: "cyan" });
    const title = document.createElement("div");
    title.className = "output-title";
    block.appendChild(title);

    const body = document.createElement("pre");
    body.className = "project-card";
    block.appendChild(body);

    window.typewrite(title, "OPERATIONAL HISTORY", 14, () => {
      const text = PORTFOLIO_DATA.experience
        .map(
          (item) =>
            [
              `> ${item.period}`,
              `${item.role} @ ${item.org}`,
              `${item.notes}`,
            ].join("\n")
        )
        .join("\n\n");
      window.typewrite(body, text, 10);
    });

    return block;
  }

  function createSkillsCard() {
    const block = window.appendOutputBlock({ type: "card", color: "cyan" });
    const title = document.createElement("div");
    title.className = "output-title";
    block.appendChild(title);

    const body = document.createElement("pre");
    body.className = "project-card";
    block.appendChild(body);

    window.typewrite(title, "ABILITY MATRIX", 14, () => {
      const lines = [];
      PORTFOLIO_DATA.skills.forEach((group) => {
        lines.push(`[${group.category}]`);
        group.items.forEach((item) => {
          const level = levelFor(item);
          lines.push(`  ${item.padEnd(18, " ")} ${barFor(level)} ${String(level).padStart(3, " ")}%`);
        });
        lines.push("");
      });
      window.typewrite(body, lines.join("\n").trimEnd(), 10);
    });

    return block;
  }

  function createProjectsTableCard() {
    const block = window.appendOutputBlock({ type: "card", color: "cyan" });
    const title = document.createElement("div");
    title.className = "output-title";
    block.appendChild(title);

    const body = document.createElement("pre");
    body.className = "project-card";
    block.appendChild(body);

    window.typewrite(title, "CLASSIFIED PROJECTS", 14, () => {
      window.typewrite(body, projectsTable(), 10);
    });

    return block;
  }

  function projectById(id) {
    const value = String(id || "").toUpperCase();
    return PORTFOLIO_DATA.projects.find((project) => project.id === value);
  }

  function buildHelpCommandText() {
    return helpText();
  }

  function buildResumePdfBlob() {
    const lines = [
      "TORRA.TAHA",
      "Designer + Developer",
      "",
      "Selected capabilities:",
      " - UI/UX",
      " - Frontend engineering",
      " - Motion systems",
      " - Creative technology",
      "",
      "Contact:",
      `email: ${PORTFOLIO_DATA.contact.email}`,
      `github: ${PORTFOLIO_DATA.contact.github}`,
      `linkedin: ${PORTFOLIO_DATA.contact.linkedin}`,
      "",
      "This is a generated fallback resume PDF.",
    ];

    function escapePdfText(text) {
      return String(text)
        .replace(/\\/g, "\\\\")
        .replace(/\(/g, "\\(")
        .replace(/\)/g, "\\)");
    }

    const contentLines = [];
    let y = 740;
    lines.forEach((line, index) => {
      const size = index === 0 ? 24 : index === 1 ? 14 : 11;
      if (index === 0) {
        contentLines.push(`BT /F1 ${size} Tf 72 ${y} Td (${escapePdfText(line)}) Tj ET`);
      } else {
        y -= index === 1 ? 24 : 16;
        contentLines.push(`BT /F1 ${size} Tf 72 ${y} Td (${escapePdfText(line)}) Tj ET`);
      }
    });

    const contentStream = contentLines.join("\n");
    const objects = [
      `1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`,
      `2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n`,
      `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`,
      `4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n`,
      `5 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
    ];

    let pdf = "%PDF-1.4\n";
    const offsets = [0];
    objects.forEach((object) => {
      offsets.push(pdf.length);
      pdf += object;
    });
    const xrefStart = pdf.length;
    pdf += "xref\n";
    pdf += "0 6\n";
    pdf += "0000000000 65535 f \n";
    for (let i = 1; i <= 5; i += 1) {
      pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
    }
    pdf += "trailer\n";
    pdf += "<< /Size 6 /Root 1 0 R >>\n";
    pdf += "startxref\n";
    pdf += `${xrefStart}\n`;
    pdf += "%%EOF";

    return new Blob([pdf], { type: "application/pdf" });
  }

  const COMMANDS = {
    help: {
      description: "List all available commands",
      execute() {
        window.printOutput(buildHelpCommandText(), { type: "ascii", typewriter: true });
      },
    },
    whoami: {
      description: "Subject identification",
      execute() {
        const img = document.getElementById("profile-img");
        if (img) {
          window.glitchElement(img, 900);
        }
        window.spikeWaveform?.(1.6, 420);
        window.printOutput(subjectText(), { typewriter: true });
      },
    },
    skills: {
      description: "Abilities and tech stack",
      execute() {
        window.printOutput(skillsText(), { typewriter: true });
      },
    },
    projects: {
      description: "View classified projects",
      execute() {
        window.printOutput(projectsTable(), { type: "ascii", typewriter: true });
      },
    },
    project: {
      description: "Inspect a single project",
      execute(args) {
        const id = args[0];
        const project = projectById(id);
        if (!project) {
          window.printOutput(`ERROR: Project ID '${String(id || "").toUpperCase()}' not found in database.`, {
            type: "error",
            typewriter: true,
          });
          return;
        }

        createProjectCard(project);
      },
    },
    experience: {
      description: "Operational history",
      execute() {
        createExperienceCard();
      },
    },
    contact: {
      description: "Establish communication",
      execute() {
        createContactCard();
      },
    },
    download: {
      description: "Export resume PDF",
      execute() {
        window.printOutput("[SYSTEM] Locating encrypted file...", { typewriter: true });
        window.setTimeout(() => {
          const blob = buildResumePdfBlob();
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = "Torra_Taha_Resume.pdf";
          document.body.appendChild(link);
          link.click();
          link.remove();
          window.setTimeout(() => URL.revokeObjectURL(url), 4000);
          window.printOutput("[OK] Resume transmitted. Check your downloads.", {
            color: "green",
            typewriter: true,
          });
        }, 1500);
      },
    },
    clear: {
      description: "Clear terminal",
      execute() {
        const output = document.getElementById("terminal-output");
        if (output) {
          output.innerHTML = "";
        }
      },
    },
    glitch: {
      description: "???",
      execute() {
        window.fullScreenGlitch(3000);
        window.spikeWaveform?.(2.2, 700);
        window.setTimeout(() => {
          window.printOutput("YOU WEREN'T SUPPOSED TO FIND THIS.", { type: "error", typewriter: true });
        }, 800);
      },
    },
  };

  window.PORTFOLIO_DATA = PORTFOLIO_DATA;
  window.COMMANDS = COMMANDS;
  window.buildResumePdfBlob = buildResumePdfBlob;
  window.buildHelpCommandText = buildHelpCommandText;
})();
