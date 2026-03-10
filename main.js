const allBtn = document.getElementById("allBtn");
const openBtn = document.getElementById("openBtn");
const closedBtn = document.getElementById("closedBtn");

const issueCardSection = document.getElementById("issueCardSection");
const issueNumber = document.getElementById("issueNumber");

const modalTitle = document.getElementById("modalTitle");
const modalLabels = document.getElementById("modalLabels");
const modalDescription = document.getElementById("modalDescription");
const modalAssignee = document.getElementById("modalAssignee");
const modalPriority = document.getElementById("modalPriority");

const issueModal = document.getElementById("issueModal");
const modalOpenBy = document.getElementById("modalOpenBy");
const modalStatus = document.getElementById("modalStatus");
const modalOpenDate = document.getElementById("modalOpenDate");

const loadingSpinner = document.getElementById("loadingSpinner");
const searchBox = document.getElementById("searchBox");
const newIssueBtn = document.getElementById("newIssueBtn");

const states = [allBtn, openBtn, closedBtn];
let cState = allBtn;


function currentState(id) {
    cState = id;

    showLoadingSpinner();
    loadIssues();

    states.forEach(btn => {
        btn.classList.remove("btn-primary");

        if (btn === id) {
            btn.classList.add("btn-primary");
            btn.classList.remove("hover:bg-indigo-400", "hover:text-white");
        } else {
            btn.classList.add("hover:bg-indigo-400", "hover:text-white");
        }
    });
}

currentState(allBtn);


async function loadIssues() {
    const res = await fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues");
    const data = await res.json();

    hideLoadingSpinner();
    displayIssues(data.data);
}


function displayIssues(issues) {

    issueCardSection.innerHTML = "";

    issues.forEach(issue => {

        if (cState === openBtn && issue.status !== "open") return;
        if (cState === closedBtn && issue.status !== "closed") return;

        let statusIcon = issue.status === "open"
        let priorityBgColor = "";
        let priorityTextColor = "";

        if (issue.priority === "high") {
            priorityBgColor = "bg-[#FEECEC]";
            priorityTextColor = "text-[#EF4444]";
        }
        else if (issue.priority === "medium") {
            priorityBgColor = "bg-[#FFF6D1]";
            priorityTextColor = "text-[#F59E0B]";
        }
        else {
            priorityBgColor = "bg-[#EEEFF2]";
            priorityTextColor = "text-[#9CA3AF]";
        }

        let labelHtml = "";
        issue.labels.forEach(label => labelHtml += buildLabel(label));

        const issueCard = document.createElement("div");

        issueCard.classList.add(
            "card",
            "hover:cursor-pointer",
            "w-full",
            "shadow-md",
            "bg-[#ffffff]",
            "rounded-lg",
            "border-t-4",
            issue.status === "open"
                ? "border-[#00A96E]"
                : "border-[#A855F7]"
        );

        issueCard.innerHTML = `
        <div class="p-4 space-y-3">

            <div class="flex justify-between">

                <img src="${statusIcon}">

                <div class="${priorityBgColor} rounded-full w-20 flex justify-center items-center">
                    <p class="${priorityTextColor} text-[22px]">${issue.priority}</p>
                </div>

            </div>

            <div>
                <h2 class="text-[#1F2937] font-semibold text-[26px]">${issue.title}</h2>

                <p class="text-[#64748B] text-[18px] line-clamp-2 text-justify">
                ${issue.description}
                </p>
            </div>

            <div class="flex gap-1 flex-wrap">
                ${labelHtml}
            </div>

        </div>

        <div class="border-t p-4 text-[#64748B] border-[#E4E4E7]">
            <p>#${issue.id} by ${issue.author}</p>
            <p>${new Date(issue.createdAt).toLocaleDateString("en-US")}</p>
        </div>
        `;

        issueCardSection.appendChild(issueCard);

        issueCard.addEventListener("click", () => {
            showIssueModal(issue.id);
        });

    });

    issueNumber.innerText = issueCardSection.children.length;
}


async function showIssueModal(id) {

    showLoadingSpinner();

    const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`);
    const data = await res.json();

    hideLoadingSpinner();

    modalTitle.innerText = issue.title;
    modalDescription.innerText = issue.description;
    modalAssignee.innerText = issue.assignee || "john_doe";

    modalPriority.innerText = issue.priority;
    modalOpenDate.innerText =
        new Date(issue.createdAt).toLocaleDateString("en-US");

    modalLabels.innerHTML = "";

    if (issue.status === "open") {
        modalStatus.innerText = "Opened";
        modalStatus.classList.remove("bg-[#4A00FF]");
        modalStatus.classList.add("bg-[#00A96E]");
        modalOpenBy.innerText = "Opened by " + issue.author;
    }
    else {
        modalStatus.innerText = "Closed";
        modalStatus.classList.remove("bg-[#00A96E]");
        modalStatus.classList.add("bg-[#4A00FF]");
        modalOpenBy.innerText = "Closed by " + issue.author;
    }

    if (issue.priority === "high") {
        modalPriority.classList.add("bg-[#EF4444]");
    }
    else if (issue.priority === "medium") {
        modalPriority.classList.add("bg-[#D97706]");
    }
    else {
        modalPriority.classList.add("bg-[#9CA3AF]");
    }

    let labelHtml = "";
    issue.labels.forEach(label => labelHtml += buildLabel(label));

    modalLabels.innerHTML = labelHtml;

    issueModal.showModal();
}


function buildLabel(label) {

    if (label === "bug") {
        return `<div class="bg-[#FEECEC] border border-[#FECACA] rounded-lg px-1">
        <p class="text-[#EF4444] text-[13px] font-medium">BUG</p>
        </div>`;
    }

    if (label === "help wanted") {
        return `<div class="bg-[#FFF8DB] border border-[#FDE68A] rounded-lg px-1">
        <p class="text-[#D97706] text-[13px] font-medium">HELP WANTED</p>
        </div>`;
    }

    if (label === "enhancement") {
        return `<div class="bg-[#DEFCE8] border border-[#BBF7D0] rounded-lg px-1">
        <p class="text-[#00A96E] text-[13px] font-medium">ENHANCEMENT</p>
        </div>`;
    }

    if (label === "good first issue") {
        return `<div class="bg-[#DEFCE8] border border-[#BBF7D0] rounded-lg px-1">
        <p class="text-[#00A96E] text-[13px] font-medium">GOOD FIRST ISSUE</p>
        </div>`;
    }

    if (label === "documentation") {
        return `<div class="bg-[#DEFCE8] border border-[#BBF7D0] rounded-lg px-1">
        <p class="text-[#00A96E] text-[13px] font-medium">DOCUMENTATION</p>
        </div>`;
    }
}


newIssueBtn.addEventListener("click", () => {

    const searchedText = searchBox.value.trim();

    searchedText !== ""
        ? searchIssue(searchedText)
        : loadIssues();
});


searchBox.addEventListener("input", () => {

    if (searchBox.value.trim() === "") {
        loadIssues();
    }
});


async function searchIssue(text) {

    showLoadingSpinner();

    const res = await fetch(` https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${text}`);

    const data = await res.json();

    hideLoadingSpinner();

    displayIssues(data.data);
}


function showLoadingSpinner() {
    loadingSpinner.classList.remove("hidden");
    issueCardSection.classList.add("hidden");
}

function hideLoadingSpinner() {
    issueCardSection.classList.remove("hidden");
    loadingSpinner.classList.add("hidden");
}


loadIssues();