export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Acquisition",
    "유입 확대"
  ],
  [
    "Conversion & retention",
    "전환 및 재방문"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Try the Cozl product",
    "ko": "코즐 제품 직접 써보기",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Run a sample discount simulation on the free tool.",
      "Note where the value lands and what could confuse a new brand."
    ],
    "stepsKo": [
      "무료 도구로 할인 시뮬레이션을 직접 돌려본다.",
      "가치가 어디서 보이는지, 새 브랜드가 헷갈릴 지점을 메모한다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "ceo-priority-map",
    "phase": 0,
    "start": 1,
    "end": 4,
    "kind": "planning",
    "en": "Map the CEO's priorities",
    "ko": "CEO 우선순위 지도 만들기",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "List the CEO's top five priorities for the quarter.",
      "Give each one an owner, a deadline and a success measure."
    ],
    "stepsKo": [
      "이번 분기 CEO의 우선순위 다섯 가지를 적는다.",
      "각각에 담당자, 마감일, 성공 지표를 붙인다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "metrics-dashboard",
    "phase": 3,
    "start": 6,
    "end": 22,
    "kind": "analytics",
    "en": "Build the pilot KPI dashboard",
    "ko": "파일럿 KPI 대시보드 구축",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Track signups, trials and pilots in PostHog.",
      "Add the savings each pilot reports as a tracked metric."
    ],
    "stepsKo": [
      "가입, 체험, 파일럿을 PostHog에 기록한다.",
      "파일럿이 보고한 절감액도 지표로 넣는다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "ceo-priority-map"
    ]
  },
  {
    "id": "weekly-metrics-digest",
    "phase": 3,
    "start": 9,
    "end": 90,
    "kind": "monitoring",
    "en": "Ship a weekly metrics digest",
    "ko": "주간 지표 요약 보내기",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Summarise signups, pilots and pipeline every Monday.",
      "Flag anything off track with a next step and an owner."
    ],
    "stepsKo": [
      "월요일마다 가입, 파일럿, 파이프라인을 요약한다.",
      "벗어난 항목은 다음 행동과 담당자를 붙여 표시한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "metrics-dashboard"
    ],
    "repeatEvery": 7
  },
  {
    "id": "pilot-target-list",
    "phase": 1,
    "start": 8,
    "end": 18,
    "kind": "research",
    "en": "Build a pilot target list",
    "ko": "파일럿 타깃 리스트 만들기",
    "channels": [
      "docs"
    ],
    "steps": [
      "List 40 consumer brands that discount heavily.",
      "Rank them by fit for a first pilot."
    ],
    "stepsKo": [
      "할인을 많이 하는 소비자 브랜드 40곳을 적는다.",
      "첫 파일럿에 맞는 순서로 줄을 세운다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "weekly-leadership-sync",
    "phase": 0,
    "start": 4,
    "end": 90,
    "kind": "planning",
    "en": "Run the weekly leadership meeting",
    "ko": "주간 리더십 미팅 운영",
    "channels": [
      "slack",
      "docs"
    ],
    "steps": [
      "Send the agenda a day ahead and log every action.",
      "Chase each action until it is done or dropped."
    ],
    "stepsKo": [
      "전날 의제를 보내고 모든 액션을 기록한다.",
      "각 액션을 끝나거나 접힐 때까지 쫓는다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "ceo-priority-map"
    ],
    "repeatEvery": 7
  },
  {
    "id": "pilot-outreach",
    "phase": 1,
    "start": 16,
    "end": 32,
    "kind": "campaign",
    "en": "Draft tailored pilot outreach",
    "ko": "파일럿 아웃리치 메일 작성",
    "channels": [
      "gmail",
      "docs"
    ],
    "steps": [
      "Write three email angles for the top 20 brands.",
      "Personalise each with a saving estimate."
    ],
    "stepsKo": [
      "상위 20곳에 쓸 메일 세 가지 각도를 쓴다.",
      "각 메일에 절감 추정치를 넣어 개인화한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "pilot-target-list",
      "briefing-kit"
    ]
  },
  {
    "id": "action-log",
    "phase": 0,
    "start": 3,
    "end": 14,
    "kind": "documentation",
    "en": "Start a decision and action log",
    "ko": "의사결정·실행 로그 시작",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Keep one log of decisions, owners and due dates.",
      "Review open actions at every leadership meeting."
    ],
    "stepsKo": [
      "결정, 담당자, 마감일을 한 문서에 기록한다.",
      "리더십 미팅마다 열린 액션을 점검한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "ceo-priority-map"
    ]
  },
  {
    "id": "briefing-kit",
    "phase": 2,
    "start": 12,
    "end": 28,
    "kind": "documentation",
    "en": "Build a customer briefing kit",
    "ko": "고객 브리핑 자료 만들기",
    "channels": [
      "docs",
      "product"
    ],
    "steps": [
      "Turn the savings estimate into a one-page brief.",
      "Add the four customer segments and two proof points."
    ],
    "stepsKo": [
      "절감 추정치를 한 장 브리핑으로 정리한다.",
      "고객 네 유형과 근거 두 가지를 넣는다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "data-room",
    "phase": 1,
    "start": 18,
    "end": 34,
    "kind": "documentation",
    "en": "Refresh the investor data room",
    "ko": "투자자 데이터룸 정비",
    "channels": [
      "docs"
    ],
    "steps": [
      "Gather metrics, deck and FAQs in one folder.",
      "Keep a dated archive of every version shared."
    ],
    "stepsKo": [
      "지표, 덱, FAQ를 한 폴더에 모은다.",
      "공유한 버전을 날짜별로 보관한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "ceo-priority-map"
    ]
  },
  {
    "id": "investor-list",
    "phase": 1,
    "start": 12,
    "end": 26,
    "kind": "research",
    "en": "Build an investor target list",
    "ko": "투자자 타깃 리스트 만들기",
    "channels": [
      "docs"
    ],
    "steps": [
      "List 60 investors who back early-stage AI firms.",
      "Note warm paths through the founding team."
    ],
    "stepsKo": [
      "초기 AI 기업에 투자하는 투자자 60곳을 적는다.",
      "창업팀을 통한 연결 경로를 메모한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "ceo-priority-map"
    ]
  },
  {
    "id": "signup-flow-test",
    "phase": 2,
    "start": 24,
    "end": 34,
    "kind": "testing",
    "en": "Test the trial signup flow",
    "ko": "체험 가입 흐름 점검",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Sign up as a brand would and log friction points.",
      "Share the top five fixes with the founders."
    ],
    "stepsKo": [
      "브랜드처럼 가입해 막히는 지점을 기록한다.",
      "고칠 점 다섯 가지를 창업팀에 공유한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "metrics-dashboard"
    ]
  },
  {
    "id": "monthly-investor-update",
    "phase": 3,
    "start": 20,
    "end": 90,
    "kind": "documentation",
    "en": "Send the monthly investor update",
    "ko": "월간 투자자 업데이트 발송",
    "channels": [
      "gmail",
      "docs"
    ],
    "steps": [
      "Draft metrics, wins and asks from the CEO notes.",
      "Keep the same structure so it reads fast."
    ],
    "stepsKo": [
      "CEO 메모로 지표, 성과, 요청을 초안한다.",
      "빨리 읽히도록 같은 구조를 유지한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "data-room",
      "metrics-dashboard"
    ],
    "repeatEvery": 30
  },
  {
    "id": "key-hire-search",
    "phase": 3,
    "start": 24,
    "end": 52,
    "kind": "building",
    "en": "Run the first key hire search",
    "ko": "첫 핵심 채용 진행",
    "channels": [
      "docs",
      "gmail"
    ],
    "steps": [
      "Write the role brief, scorecard and interview loop.",
      "Screen candidates and book the CEO's first calls."
    ],
    "stepsKo": [
      "역할 정의서, 평가표, 면접 절차를 만든다.",
      "후보를 추리고 CEO 첫 통화를 잡는다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "ceo-priority-map"
    ]
  },
  {
    "id": "pilot-onboarding",
    "phase": 2,
    "start": 30,
    "end": 55,
    "kind": "conversion",
    "en": "Onboard the first pilot brand",
    "ko": "첫 파일럿 브랜드 온보딩",
    "channels": [
      "gmail",
      "product",
      "docs"
    ],
    "steps": [
      "Agree success criteria and start the data connection.",
      "Set a weekly check-in with the brand contact."
    ],
    "stepsKo": [
      "성공 기준을 정하고 데이터 연결을 시작한다.",
      "브랜드 담당자와 주간 점검을 잡는다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "pilot-outreach",
      "signup-flow-test"
    ]
  },
  {
    "id": "risk-review",
    "phase": 3,
    "start": 34,
    "end": 90,
    "kind": "monitoring",
    "en": "Flag risks before they get expensive",
    "ko": "비싸지기 전에 리스크 보고",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "List three risks that could turn costly this month.",
      "Bring each one with a proposed fix to the CEO."
    ],
    "stepsKo": [
      "이번 달 비싸질 수 있는 리스크 셋을 적는다.",
      "각각 해결안을 붙여 CEO에게 가져간다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "action-log",
      "weekly-metrics-digest"
    ],
    "repeatEvery": 30
  },
  {
    "id": "pilot-health-check",
    "phase": 2,
    "start": 45,
    "end": 90,
    "kind": "monitoring",
    "en": "Check pilot accounts every week",
    "ko": "파일럿 계정 주간 점검",
    "channels": [
      "analytics",
      "gmail"
    ],
    "steps": [
      "Flag quiet or stalled accounts every Friday.",
      "Send the CEO a two-line status note."
    ],
    "stepsKo": [
      "매주 금요일 조용하거나 멈춘 계정을 표시한다.",
      "CEO에게 두 줄 상태 메모를 보낸다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "pilot-onboarding"
    ],
    "repeatEvery": 7
  },
  {
    "id": "holdout-test",
    "phase": 2,
    "start": 40,
    "end": 62,
    "kind": "experiment",
    "en": "Design a holdout test",
    "ko": "홀드아웃 테스트 설계",
    "channels": [
      "analytics",
      "product",
      "docs"
    ],
    "steps": [
      "Pick one offer and size the control group.",
      "Agree how results get measured and shared."
    ],
    "stepsKo": [
      "오퍼 하나를 고르고 대조군 크기를 정한다.",
      "결과 측정·공유 방식을 합의한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "pilot-onboarding"
    ]
  },
  {
    "id": "pilot-to-paid",
    "phase": 2,
    "start": 52,
    "end": 78,
    "kind": "conversion",
    "en": "Turn pilots into paid deals",
    "ko": "파일럿을 유료 계약으로 전환",
    "channels": [
      "gmail",
      "docs"
    ],
    "steps": [
      "Agree next-step scope, owner and price.",
      "Send a one-page proposal the same day."
    ],
    "stepsKo": [
      "다음 단계 범위, 담당자, 가격을 합의한다.",
      "같은 날 한 장 제안서를 보낸다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "pilot-onboarding",
      "holdout-test"
    ]
  },
  {
    "id": "pilot-recap-video",
    "phase": 3,
    "start": 62,
    "end": 74,
    "kind": "video",
    "en": "Publish a 90-second pilot recap video",
    "ko": "파일럿 성과 90초 영상 공개",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Cut a 90-second recap of the first pilot's holdout results.",
      "Share it with the CEO for investor and customer follow-ups."
    ],
    "stepsKo": [
      "첫 파일럿 홀드아웃 결과를 90초 영상으로 정리한다.",
      "CEO가 투자자·고객 후속 연락에 쓰도록 공유한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "holdout-test",
      "pilot-onboarding"
    ]
  }
];

const roadmapVersion = "20261228-cozl-labs-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'cozl-labs-growth-strategy-v1';
    const revisionKey = 'cozl-labs-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Use the free simulation tool and the try page as a new brand would, so the plan starts from what the product actually shows a customer.",
    "briefKo": "무료 시뮬레이션 도구와 체험 페이지를 새 브랜드의 입장에서 써보며, 계획의 출발점을 제품이 고객에게 실제로 보여주는 것으로 삼는다.",
    "kpi": "Five product observations shared with the team",
    "kpiKo": "팀에 공유한 제품 관찰 5건",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "ceo-priority-map": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn the CEO's open list into five written priorities for the next 90 days, each with one owner, a deadline and a measure of done.",
    "briefKo": "CEO의 머릿속 목록을 향후 90일 우선순위 다섯 개로 문서화하고, 각각에 담당자 한 명, 마감일, 완료 기준을 붙인다.",
    "kpi": "Five priorities agreed and signed off by the CEO",
    "kpiKo": "CEO가 승인한 우선순위 5개",
    "gate": "CEO confirms the list in the first leadership meeting",
    "gateKo": "첫 리더십 미팅에서 CEO가 목록을 확정",
    "url": "/"
  },
  "metrics-dashboard": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Create one simple view of signups, trial starts, active pilots and reported savings so every meeting argues from the same numbers.",
    "briefKo": "가입, 체험 시작, 진행 중 파일럿, 보고된 절감액을 한 화면에서 보게 만들어 모든 회의가 같은 숫자로 이야기하게 한다.",
    "kpi": "Dashboard refreshed weekly with all four metrics populated",
    "kpiKo": "네 지표가 모두 채워진 대시보드 주간 갱신",
    "gate": "Four core metrics defined with the founders",
    "gateKo": "창업팀과 핵심 지표 4개 정의",
    "url": "/market-research/opportunities"
  },
  "weekly-metrics-digest": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Every Monday send a short digest of signups, pilots and pipeline with one flagged risk and its next step.",
    "briefKo": "매주 월요일 가입, 파일럿, 파이프라인을 짧게 요약하고, 위험 신호 하나와 다음 행동을 함께 보낸다.",
    "kpi": "Digest sent on time at least 11 weeks out of 12",
    "kpiKo": "12주 중 11주 이상 정시 발송",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "pilot-target-list": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build a ranked list of 40 consumer brands that discount heavily, scored on fit for a first pilot and reachable through the team's network.",
    "briefKo": "할인을 많이 하는 소비자 브랜드 40곳을 첫 파일럿 적합도와 팀 네트워크 연결 가능성으로 점수화해 순위를 매긴다.",
    "kpi": "40 brands with a named contact path and a fit score",
    "kpiKo": "연결 경로와 적합도 점수가 붙은 40곳 확보",
    "gate": "Top 10 reviewed and approved by the CEO",
    "gateKo": "상위 10곳을 CEO가 검토·승인",
    "url": "/market-research/opportunities"
  },
  "weekly-leadership-sync": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Own the weekly leadership meeting end to end: agenda out the day before, decisions and actions logged, nothing left without an owner.",
    "briefKo": "주간 리더십 미팅을 처음부터 끝까지 맡아 의제는 전날 보내고, 결정과 액션은 기록하며, 담당자 없는 항목을 남기지 않는다.",
    "kpi": "Actions closed on time, at least 80 percent each month",
    "kpiKo": "액션 정시 완료율 월 80% 이상",
    "gate": "Meeting held two weeks in a row with a shared agenda",
    "gateKo": "공유 의제로 2주 연속 회의 개최",
    "url": "/"
  },
  "pilot-outreach": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write three email angles grounded in each brand's own discount behaviour, and pair every email with an estimated saving for that brand.",
    "briefKo": "각 브랜드의 실제 할인 행태에 근거한 메일 세 가지 각도를 쓰고, 메일마다 그 브랜드의 예상 절감액을 붙인다.",
    "kpi": "20 personalised emails sent and reply rate tracked",
    "kpiKo": "개인화 메일 20통 발송 및 회신율 추적",
    "gate": "First three emails reviewed by the CEO before sending",
    "gateKo": "첫 3통은 CEO 검토 후 발송",
    "url": "/market-research/opportunities"
  },
  "action-log": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Set up a single decision and action log that every leadership meeting reads from and updates, so requests stop living in chat threads.",
    "briefKo": "모든 리더십 미팅이 읽고 갱신하는 단일 의사결정·실행 로그를 만들어 요청이 채팅 스레드에 흩어지지 않게 한다.",
    "kpi": "All actions from leadership meetings logged within 24 hours",
    "kpiKo": "리더십 미팅 액션 24시간 내 전부 기록",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "briefing-kit": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Package the savings estimate, the four customer types and the strongest proof points into a one-page brief a brand or advisor can read in two minutes.",
    "briefKo": "절감 추정치, 고객 네 유형, 핵심 근거를 브랜드나 조언자가 2분에 읽는 한 장 브리핑으로 묶는다.",
    "kpi": "Brief used in every pilot email and first customer meeting",
    "kpiKo": "모든 파일럿 메일과 첫 고객 미팅에 브리핑 사용",
    "gate": "Brief reviewed by the CEO",
    "gateKo": "CEO 검토 완료",
    "url": "/market-research/competitors"
  },
  "data-room": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Bring metrics, the deck, FAQs and legal documents into one dated investor data room that is always ready to share.",
    "briefKo": "지표, 덱, FAQ, 법률 문서를 언제든 공유할 수 있는 날짜별 투자자 데이터룸 하나로 모은다.",
    "kpi": "Data room shared within 24 hours of any investor request",
    "kpiKo": "투자자 요청 시 24시간 내 데이터룸 공유",
    "gate": "CEO approves the folder structure",
    "gateKo": "CEO가 폴더 구조 승인",
    "url": "/"
  },
  "investor-list": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Map 60 investors who back early-stage AI companies, with warm introduction paths through the founding team and a first-contact note for each.",
    "briefKo": "초기 AI 기업에 투자하는 투자자 60곳을 창업팀 연결 경로와 첫 연락 메모와 함께 정리한다.",
    "kpi": "60 investors with stage fit and warm path noted",
    "kpiKo": "투자 단계 적합도와 연결 경로가 적힌 60곳",
    "gate": "Top 20 reviewed with the CEO",
    "gateKo": "상위 20곳 CEO와 검토",
    "url": "/market-research/search"
  },
  "signup-flow-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Go through the trial signup as a brand would, from landing to connected data, and log every question or point of friction.",
    "briefKo": "브랜드처럼 랜딩부터 데이터 연결까지 체험 가입을 직접 통과하며 생기는 질문과 마찰을 모두 기록한다.",
    "kpi": "Top five friction fixes agreed with the founders",
    "kpiKo": "창업팀과 합의한 마찰 개선 5건",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  },
  "monthly-investor-update": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Send a monthly update in a fixed format: metrics, wins, lowlights and clear asks, so investors stay current without ad hoc chasing.",
    "briefKo": "지표, 성과, 아쉬운 점, 요청 사항을 고정 형식으로 매달 보내 투자자가 따로 캐묻지 않아도 현황을 알게 한다.",
    "kpi": "Update sent within the first five working days of each month",
    "kpiKo": "매달 첫 5영업일 내 발송",
    "gate": "CEO approves the first two editions before sending",
    "gateKo": "첫 2회는 CEO 승인 후 발송",
    "url": "/"
  },
  "key-hire-search": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Take one key hire off the CEO's plate: write the role brief and scorecard, run screening and hand over a shortlist with notes.",
    "briefKo": "핵심 채용 한 건을 CEO 부담에서 덜어낸다. 역할 정의서와 평가표를 쓰고 스크리닝을 진행해 메모가 붙은 후보군을 넘긴다.",
    "kpi": "Five qualified candidates presented within four weeks",
    "kpiKo": "4주 내 자격을 갖춘 후보 5명 제시",
    "gate": "Role scorecard approved by the CEO before sourcing",
    "gateKo": "채용 전 CEO가 평가표 승인",
    "url": "/"
  },
  "pilot-onboarding": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Bring the first brand pilot from yes to live: agree what success looks like, start the data connection and set the check-in rhythm.",
    "briefKo": "첫 브랜드 파일럿을 수락에서 가동까지 이끈다. 성공 기준을 합의하고 데이터 연결을 시작하며 점검 주기를 정한다.",
    "kpi": "Pilot live within 14 days of the brand's yes",
    "kpiKo": "브랜드 수락 후 14일 내 파일럿 가동",
    "gate": "Written success criteria signed by the brand and the CEO",
    "gateKo": "브랜드와 CEO가 성공 기준 문서에 서명",
    "url": "/"
  },
  "risk-review": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run a monthly pre-mortem that names the three risks most likely to become expensive and brings the CEO a proposed fix for each.",
    "briefKo": "매달 비싸질 가능성이 큰 리스크 셋을 먼저 짚고, 각각의 해결안을 붙여 CEO에게 가져가는 사전 점검을 운영한다.",
    "kpi": "Three risks raised each month, all with an owner and a fix",
    "kpiKo": "매달 리스크 3건 제기, 전부 담당자와 해결안 포함",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  },
  "pilot-health-check": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Review every active pilot weekly for quiet accounts, missed check-ins or stalled data connections, and surface them before they churn.",
    "briefKo": "가동 중인 파일럿을 매주 점검해 조용해진 계정, 건너뛴 점검, 멈춘 데이터 연결을 이탈 전에 드러낸다.",
    "kpi": "Every active pilot reviewed weekly with a status note sent",
    "kpiKo": "가동 파일럿 전부 주간 점검 및 상태 메모 발송",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "holdout-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Design one clean holdout with a pilot brand: pick the offer, size the control group and agree how the result will be read.",
    "briefKo": "파일럿 브랜드와 깔끔한 홀드아웃 하나를 설계한다. 오퍼를 고르고 대조군 크기를 정하며 결과 해석 방식을 합의한다.",
    "kpi": "One holdout live with a documented control size",
    "kpiKo": "대조군 크기가 문서화된 홀드아웃 1건 가동",
    "gate": "Brand signs off the test design and measurement plan",
    "gateKo": "브랜드가 테스트 설계와 측정 계획 승인",
    "url": "/market-research/channels"
  },
  "pilot-to-paid": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Convert a finished pilot into a paid next step by agreeing scope, price and owner, and sending a one-page proposal the same day.",
    "briefKo": "끝난 파일럿을 유료 다음 단계로 전환한다. 범위, 가격, 담당자를 합의하고 같은 날 한 장 제안서를 보낸다.",
    "kpi": "At least one pilot converted to a paid next step",
    "kpiKo": "최소 1개 파일럿을 유료 다음 단계로 전환",
    "gate": "CEO approves price and scope before the proposal goes out",
    "gateKo": "제안서 발송 전 CEO가 가격과 범위 승인",
    "url": "/"
  },
  "pilot-recap-video": {
    "priority": "medium",
    "evidence": "The Chief of Staff prepares briefings and materials for customers, advisors and investors and turns pilot work into something the CEO can show.",
    "evidenceKo": "Chief of Staff는 고객·자문·투자자용 브리핑 자료를 준비하고 파일럿 성과를 CEO가 보여줄 수 있는 형태로 만든다.",
    "hypothesis": "A short video of the holdout result makes the pilot outcome easier for investors and prospects to grasp than another deck slide.",
    "hypothesisKo": "홀드아웃 결과를 담은 짧은 영상이 덱 슬라이드보다 투자자와 잠재 고객이 파일럿 성과를 이해하기 쉽게 만든다.",
    "brief": "Turn the first pilot's holdout results into a short customer-facing video the CEO can send to investors and prospects.",
    "briefKo": "첫 파일럿 홀드아웃 결과를 CEO가 투자자와 잠재 고객에게 보낼 수 있는 짧은 영상으로 만든다.",
    "kpi": "One recap video shared with 10 investor and prospect contacts",
    "kpiKo": "투자자·잠재 고객 10곳에 공유한 요약 영상 1편",
    "gate": "",
    "gateKo": "",
    "url": "/evidence"
  }
};
