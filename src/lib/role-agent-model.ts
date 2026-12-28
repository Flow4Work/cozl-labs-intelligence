type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "operating-rhythm",
    "name": [
      "Operating rhythm",
      "운영 리듬"
    ],
    "steps": [
      "Every week the agent drafts the leadership agenda from open actions, logs decisions with owners and deadlines, and chases anything overdue before the next meeting.",
      "매주 에이전트가 열린 액션에서 리더십 의제 초안을 만들고, 결정을 담당자·마감일과 함께 기록하며, 기한이 지난 항목을 다음 회의 전에 쫓는다."
    ],
    "measurement": [
      "Share of action items closed by their due date, reviewed every Monday",
      "마감일 안에 닫힌 액션 아이템 비율, 매주 월요일 점검"
    ],
    "channels": [
      "slack",
      "docs"
    ]
  },
  {
    "id": "investor-pipeline",
    "name": [
      "Investor pipeline",
      "투자자 파이프라인"
    ],
    "steps": [
      "The agent keeps the investor list, data room and monthly update in sync, and prepares a one-page brief for every investor meeting on the calendar.",
      "에이전트가 투자자 리스트, 데이터룸, 월간 업데이트를 같은 상태로 유지하고, 예정된 투자자 미팅마다 한 장 브리핑을 준비한다."
    ],
    "measurement": [
      "Investor meetings booked per month and data room requests answered within 24 hours",
      "월 투자자 미팅 성사 수와 24시간 내 데이터룸 요청 응답 건수"
    ],
    "channels": [
      "gmail",
      "docs"
    ]
  },
  {
    "id": "pilot-pipeline",
    "name": [
      "Pilot pipeline",
      "파일럿 파이프라인"
    ],
    "steps": [
      "The agent tracks every target brand from first email to live pilot, drafts personalised outreach with a saving estimate, and flags stalled pilots each week.",
      "에이전트가 타깃 브랜드를 첫 메일부터 가동 중인 파일럿까지 추적하고, 절감 추정치를 넣은 맞춤 아웃리치 초안을 쓰며, 멈춘 파일럿을 매주 표시한다."
    ],
    "measurement": [
      "Pilot reply rate, pilots started, and pilots converted to a paid next step",
      "파일럿 회신율, 파일럿 시작 수, 유료 다음 단계 전환 수"
    ],
    "channels": [
      "gmail",
      "docs",
      "analytics"
    ]
  },
  {
    "id": "ceo-project-desk",
    "name": [
      "CEO project desk",
      "CEO 프로젝트 데스크"
    ],
    "steps": [
      "The agent turns each project the CEO hands over into a short brief, a checklist of steps and a weekly status note, and prepares customer and hiring materials from the same facts.",
      "에이전트가 CEO가 넘긴 프로젝트마다 짧은 브리프, 단계 체크리스트, 주간 상태 메모를 만들고, 같은 사실관계로 고객·채용 자료를 준비한다."
    ],
    "measurement": [
      "Projects handed over closed or advanced each month, with days from handover to first draft",
      "넘겨받은 프로젝트의 월별 완료·진전 건수와 인계부터 초안까지 걸린 일수"
    ],
    "channels": [
      "docs",
      "slack",
      "product"
    ]
  },
  {
    "id": "monthly-reporting",
    "name": [
      "Monthly reporting",
      "월간 리포팅"
    ],
    "steps": [
      "The agent assembles the weekly metrics digest and the monthly investor update from tracked events, highlights what moved and what needs a decision.",
      "에이전트가 추적 이벤트로 주간 지표 요약과 월간 투자자 업데이트를 만들고, 무엇이 움직였고 무엇에 결정이 필요한지 짚는다."
    ],
    "measurement": [
      "Reports sent on schedule and percentage of metrics populated without manual edits",
      "예정대로 발송된 리포트 수와 수동 수정 없이 채워진 지표 비율"
    ],
    "channels": [
      "analytics",
      "docs",
      "gmail"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "product-preview": "pilot-pipeline",
  "ceo-priority-map": "operating-rhythm",
  "weekly-leadership-sync": "operating-rhythm",
  "action-log": "operating-rhythm",
  "risk-review": "operating-rhythm",
  "metrics-dashboard": "monthly-reporting",
  "weekly-metrics-digest": "monthly-reporting",
  "monthly-investor-update": "monthly-reporting",
  "pilot-target-list": "pilot-pipeline",
  "pilot-outreach": "pilot-pipeline",
  "signup-flow-test": "pilot-pipeline",
  "pilot-onboarding": "pilot-pipeline",
  "holdout-test": "pilot-pipeline",
  "pilot-health-check": "pilot-pipeline",
  "pilot-to-paid": "pilot-pipeline",
  "data-room": "investor-pipeline",
  "investor-list": "investor-pipeline",
  "briefing-kit": "ceo-project-desk",
  "key-hire-search": "ceo-project-desk",
  "pilot-recap-video": "pilot-pipeline"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
