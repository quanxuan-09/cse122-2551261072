const PROGRESS_KEY = "css_planets_progress_v1";

document.addEventListener("DOMContentLoaded", () => {
    initSolarControls();
    initSelectorPlayground();
    initSpecificityQuiz();
    initLessonQuizzes();
    initProgressSystem();
    initCssIntroLab();
    initChallengeArena();
});

function getCompletedLessons() {
    try {
        return JSON.parse(localStorage.getItem(PROGRESS_KEY) || "[]");
    } catch {
        return [];
    }
}

function saveCompletedLessons(list) {
    try {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(list));
    } catch {
        // Ignore storage restrictions if running in restricted browser context
    }
}

function initProgressSystem() {
    const completed = getCompletedLessons();
    const totalLessons = 8;

    // Update homepage progress strip and cards
    const fill = document.getElementById("progressFill");
    const label = document.getElementById("progressLabel");
    if (fill && label) {
        const pct = Math.round((completed.length / totalLessons) * 100);
        fill.style.width = `${pct}%`;
        label.textContent = `Tiến độ học tập: ${completed.length}/${totalLessons} hành tinh (${pct}%)`;
    }

    document.querySelectorAll("[data-lesson-card]").forEach((card) => {
        const id = card.getAttribute("data-lesson-card");
        if (completed.includes(id)) {
            card.classList.add("completed");
        }
    });

    // Update "Mark lesson complete" button on subpages
    const completeBtn = document.getElementById("markCompleteBtn");
    if (completeBtn) {
        const lessonId = completeBtn.getAttribute("data-lesson-id");
        const renderBtn = (isDone) => {
            completeBtn.textContent = isDone ? "✓ Đã hoàn thành bài này" : "Đánh dấu hoàn thành bài học";
            completeBtn.className = isDone ? "btn btn-success" : "btn btn-primary";
        };

        renderBtn(completed.includes(lessonId));
        completeBtn.addEventListener("click", () => {
            let current = getCompletedLessons();
            if (current.includes(lessonId)) {
                current = current.filter((item) => item !== lessonId);
            } else {
                current.push(lessonId);
            }
            saveCompletedLessons(current);
            renderBtn(current.includes(lessonId));
        });
    }
}

function initSolarControls() {
    const stage = document.getElementById("solarStage");
    const toggleBtn = document.getElementById("toggleOrbits");
    const speedBtns = document.querySelectorAll("[data-speed]");

    if (!stage) return;

    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            const paused = stage.classList.toggle("paused");
            toggleBtn.textContent = paused ? "▶ Tiếp tục quay" : "⏸ Tạm dừng quỹ đạo";
        });
    }

    speedBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const speed = btn.getAttribute("data-speed");
            document.documentElement.style.setProperty("--orbit-speed-scale", speed);
            speedBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
        });
    });
}

function initSelectorPlayground() {
    const input = document.getElementById("selectorInput");
    const preview = document.getElementById("domPreview");
    const status = document.getElementById("selectorStatus");
    const presetBtns = document.querySelectorAll(".preset-btn");
    const applyBtn = document.getElementById("applySelectorBtn");

    if (!input || !preview || !status) return;

    const runSelector = () => {
        const raw = input.value.trim();
        preview.querySelectorAll(".matched-target").forEach((el) => {
            el.classList.remove("matched-target");
        });

        if (!raw) {
            status.textContent = "Hãy nhập hoặc chọn một CSS selector ở trên.";
            status.classList.remove("error");
            return;
        }

        const cleaned = raw.replace(/::(before|after|first-line|first-letter|placeholder|selection|marker)/g, "");

        try {
            const matches = preview.querySelectorAll(cleaned || "*");
            matches.forEach((el) => el.classList.add("matched-target"));
            status.classList.remove("error");
            status.textContent = `Đã tìm thấy ${matches.length} phần tử khớp với "${raw}".`;
        } catch {
            status.classList.add("error");
            status.textContent = `Cú pháp chưa hợp lệ hoặc trình duyệt không hỗ trợ kiểm tra trực tiếp cho: "${raw}"`;
        }
    };

    input.addEventListener("input", runSelector);
    if (applyBtn) applyBtn.addEventListener("click", runSelector);

    presetBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            input.value = btn.getAttribute("data-selector") || btn.textContent;
            runSelector();
        });
    });

    runSelector();
}

function initSpecificityQuiz() {
    const calcInput = document.getElementById("specificityInput");
    const calcResult = document.getElementById("specificityResult");
    if (!calcInput || !calcResult) return;

    const calculate = () => {
        const sel = calcInput.value.trim();
        if (!sel) {
            calcResult.textContent = "Điểm độ ưu tiên: (0, 0, 0)";
            return;
        }

        const ids = (sel.match(/#[a-zA-Z_-][\w-]*/g) || []).length;
        const withoutIds = sel.replace(/#[a-zA-Z_-][\w-]*/g, " ");
        const attrsAndClasses =
            (withoutIds.match(/\.[a-zA-Z_-][\w-]*/g) || []).length +
            (withoutIds.match(/\[[^\]]+\]/g) || []).length +
            (withoutIds.match(/(?<!:):[a-zA-Z-]+(\([^)]*\))?/g) || []).length;
        const stripped = withoutIds
            .replace(/\.[a-zA-Z_-][\w-]*/g, " ")
            .replace(/\[[^\]]+\]/g, " ")
            .replace(/::[a-zA-Z-]+/g, " __PSEUDO_EL__ ")
            .replace(/:[a-zA-Z-]+(\([^)]*\))?/g, " ");
        const pseudoEls = (stripped.match(/__PSEUDO_EL__/g) || []).length;
        const tags = (stripped.replace(/__PSEUDO_EL__/g, " ").match(/\b[a-zA-Z][a-zA-Z0-9]*\b/g) || []).length;

        const b = ids;
        const c = attrsAndClasses;
        const d = tags + pseudoEls;
        calcResult.innerHTML = `Điểm độ ưu tiên <code>(${b}, ${c}, ${d})</code> — ID: <strong>${b}</strong> · Class/Attr/Pseudo-class: <strong>${c}</strong> · Tag/Pseudo-element: <strong>${d}</strong>`;
    };

    calcInput.addEventListener("input", calculate);
    document.querySelectorAll("[data-spec-preset]").forEach((btn) => {
        btn.addEventListener("click", () => {
            calcInput.value = btn.getAttribute("data-spec-preset");
            calculate();
        });
    });
    calculate();
}

function initLessonQuizzes() {
    document.querySelectorAll(".quiz-item").forEach((quiz) => {
        const answer = quiz.getAttribute("data-answer");
        const explanation = quiz.getAttribute("data-explain") || "";
        const feedback = quiz.querySelector(".quiz-feedback");
        const options = quiz.querySelectorAll(".quiz-opt");

        options.forEach((btn) => {
            btn.addEventListener("click", () => {
                options.forEach((b) => b.classList.remove("correct", "wrong"));
                const chosen = btn.getAttribute("data-choice");
                if (chosen === answer) {
                    btn.classList.add("correct");
                    if (feedback) {
                        feedback.style.color = "#15803d";
                        feedback.textContent = `Chính xác! ${explanation}`;
                    }
                } else {
                    btn.classList.add("wrong");
                    if (feedback) {
                        feedback.style.color = "#dc2626";
                        feedback.textContent = "Chưa đúng rồi, hãy thử chọn lại nhé.";
                    }
                }
            });
        });
    });
}

function initCssIntroLab() {
    const target = document.getElementById("cssLiveCard");
    const colorSel = document.getElementById("introColor");
    const radiusSel = document.getElementById("introRadius");
    const padSel = document.getElementById("introPadding");
    const codeOut = document.getElementById("introCssCode");

    if (!target || !colorSel || !radiusSel || !padSel || !codeOut) return;

    const update = () => {
        target.style.backgroundColor = colorSel.value;
        target.style.borderRadius = `${radiusSel.value}px`;
        target.style.padding = `${padSel.value}px`;
        codeOut.textContent = `.the-hanh-tinh {\n  background-color: ${colorSel.value};\n  border-radius: ${radiusSel.value}px;\n  padding: ${padSel.value}px;\n}`;
    };

    [colorSel, radiusSel, padSel].forEach((el) => el.addEventListener("input", update));
    update();
}

function initChallengeArena() {
    const promptEl = document.getElementById("challengePrompt");
    const inputEl = document.getElementById("challengeInput");
    const checkBtn = document.getElementById("checkChallengeBtn");
    const domEl = document.getElementById("challengeDom");
    const statusEl = document.getElementById("challengeStatus");
    const tabsEl = document.getElementById("challengeTabs");

    if (!promptEl || !inputEl || !checkBtn || !domEl || !statusEl || !tabsEl) return;

    const challenges = [
        {
            title: "Màn 1: Cơ bản",
            task: "Chọn tất cả thẻ có class <code>.rocky</code>.",
            expected: ".rocky",
            hint: "Dùng dấu chấm (.) trước tên class."
        },
        {
            title: "Màn 2: Con trực tiếp",
            task: "Chỉ chọn các thẻ <code>&lt;li&gt;</code> là con trực tiếp của <code>#inner-zone</code>.",
            expected: "#inner-zone > li",
            hint: "Dùng dấu > giữa phần tử cha và con."
        },
        {
            title: "Màn 3: Thuộc tính",
            task: "Chọn các thẻ có thuộc tính <code>data-rings</code>.",
            expected: "[data-rings]",
            hint: "Đặt tên thuộc tính bên trong cặp ngoặc vuông [ ]."
        },
        {
            title: "Màn 4: Anh em liền kề",
            task: "Chọn thẻ <code>&lt;li&gt;</code> đứng ngay liền sau <code>.earth</code>.",
            expected: ".earth + li",
            hint: "Dùng dấu cộng (+) để chọn anh em đứng ngay sau."
        },
        {
            title: "Màn 5: Lớp giả vị trí",
            task: "Chọn phần tử <code>&lt;li&gt;</code> cuối cùng trong danh sách.",
            expected: "li:last-child",
            hint: "Dùng :last-child."
        },
        {
            title: "Màn 6: Phủ định",
            task: "Chọn mọi <code>&lt;li&gt;</code> KHÔNG có class <code>.rocky</code>.",
            expected: "li:not(.rocky)",
            hint: "Dùng :not(.rocky)."
        }
    ];

    let currentIdx = 0;

    const renderChallenge = () => {
        const ch = challenges[currentIdx];
        promptEl.innerHTML = `<strong>${ch.title}:</strong> ${ch.task} <span style="color:#64748b">(Gợi ý: ${ch.hint})</span>`;
        inputEl.value = "";
        statusEl.textContent = "Nhập CSS selector rồi nhấn Kiểm tra.";
        statusEl.className = "status-msg";

        domEl.querySelectorAll(".matched-target, .target-goal").forEach((el) => {
            el.classList.remove("matched-target", "target-goal");
        });
        domEl.querySelectorAll(ch.expected).forEach((el) => el.classList.add("target-goal"));

        tabsEl.querySelectorAll(".btn").forEach((b, i) => {
            b.classList.toggle("active", i === currentIdx);
        });
    };

    challenges.forEach((ch, idx) => {
        const tab = document.createElement("button");
        tab.type = "button";
        tab.className = "btn";
        tab.textContent = ch.title;
        tab.addEventListener("click", () => {
            currentIdx = idx;
            renderChallenge();
        });
        tabsEl.appendChild(tab);
    });

    const verify = () => {
        const ch = challenges[currentIdx];
        const raw = inputEl.value.trim();
        domEl.querySelectorAll(".matched-target").forEach((el) => el.classList.remove("matched-target"));

        if (!raw) {
            statusEl.className = "status-msg error";
            statusEl.textContent = "Bạn chưa nhập selector nào!";
            return;
        }

        try {
            const userNodes = Array.from(domEl.querySelectorAll(raw));
            const expectedNodes = Array.from(domEl.querySelectorAll(ch.expected));
            userNodes.forEach((el) => el.classList.add("matched-target"));

            const sameCount = userNodes.length === expectedNodes.length;
            const sameItems = sameCount && userNodes.every((el) => expectedNodes.includes(el));

            if (sameItems) {
                statusEl.className = "status-msg";
                statusEl.style.color = "#15803d";
                statusEl.textContent = `Tuyệt vời! Selector "${raw}" đã chọn chính xác ${expectedNodes.length} phần tử mục tiêu.`;
            } else {
                statusEl.className = "status-msg error";
                statusEl.textContent = `Bạn chọn được ${userNodes.length} phần tử, nhưng mục tiêu cần đúng ${expectedNodes.length} phần tử viền xanh dương nét đứt.`;
            }
        } catch {
            statusEl.className = "status-msg error";
            statusEl.textContent = "Selector không hợp lệ, kiểm tra lại dấu chấm, ngoặc hoặc ký tự nhé.";
        }
    };

    checkBtn.addEventListener("click", verify);
    inputEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter") verify();
    });

    renderChallenge();
}
