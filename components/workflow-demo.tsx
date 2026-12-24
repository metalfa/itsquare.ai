"use client"

import { useState } from "react"

type Workflow = {
  id: "issue" | "onboarding"
  label: string
  kicker: string
  steps: { title: string; text: string }[]
}

const workflows: Workflow[] = [
  {
    id: "issue",
    label: "Recurring issue",
    kicker: "Workflow example · Recurring issue",
    steps: [
      {
        title: "An employee reports a recurring issue",
        text: "Someone on the team flags the same slow login, dropped Wi-Fi or stuck printer for the second or third time. The ticket stays with one owner: ITSquare.",
      },
      {
        title: "We investigate the underlying cause",
        text: "Instead of resetting the same setting again, we look at the device, account, network and software together to understand why it keeps happening.",
      },
      {
        title: "A permanent fix or preventive action is put in place",
        text: "We correct the root cause or add a preventive step — a policy change, a driver update or a small automation — and get approval before anything goes live.",
      },
      {
        title: "The solution is documented and monitored",
        text: "What changed and why is recorded in your environment notes. We keep watching so the same issue does not quietly return.",
      },
    ],
  },
  {
    id: "onboarding",
    label: "Employee onboarding",
    kicker: "Workflow example · Employee onboarding",
    steps: [
      {
        title: "The manager submits a request",
        text: "A short form captures the role, start date and what the new hire needs to do their job.",
      },
      {
        title: "The appropriate access is approved",
        text: "Sensitive permissions are reviewed and approved by a person. Nothing is granted automatically.",
      },
      {
        title: "Accounts and permissions are configured",
        text: "Email, Microsoft 365 groups, shared drives and line-of-business apps are prepared to match the approved request.",
      },
      {
        title: "The device is prepared",
        text: "The laptop is set up, encrypted, updated, protected and enrolled in device management.",
      },
      {
        title: "The manager receives confirmation",
        text: "A summary confirms what was configured, so day one starts ready instead of waiting on a ticket.",
      },
    ],
  },
]

export function WorkflowDemo() {
  const [workflowId, setWorkflowId] = useState<Workflow["id"]>("issue")
  const [stepIndex, setStepIndex] = useState(0)
  const workflow = workflows.find((item) => item.id === workflowId) ?? workflows[0]
  const step = workflow.steps[stepIndex] ?? workflow.steps[0]

  function selectWorkflow(id: Workflow["id"]) {
    setWorkflowId(id)
    setStepIndex(0)
  }

  return (
    <div className="workflow">
      <div className="workflow__panel">
        <div className="workflow__switch" role="group" aria-label="Choose an example workflow">
          {workflows.map((item) => (
            <button key={item.id} type="button" aria-pressed={item.id === workflowId} onClick={() => selectWorkflow(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
        <ol className="workflow__steps">
          {workflow.steps.map((item, index) => {
            const activeStep = index === stepIndex
            return (
              <li key={item.title}>
                <button
                  type="button"
                  className={`workflow__step-btn${activeStep ? " is-active" : ""}`}
                  aria-current={activeStep ? "step" : undefined}
                  onClick={() => setStepIndex(index)}
                >
                  <span className="workflow__step-num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span className="workflow__step-title">{item.title}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
      <div className="workflow__detail" aria-live="polite">
        <p className="workflow__detail-kicker">
          {workflow.kicker} · Step {stepIndex + 1} of {workflow.steps.length}
        </p>
        <h3>{step.title}</h3>
        <p>{step.text}</p>
        <div className="workflow__bars" aria-hidden="true">
          {workflow.steps.map((item, index) => (
            <span key={item.title} className={`workflow__bar${index <= stepIndex ? " is-done" : ""}`}>
              <span />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
