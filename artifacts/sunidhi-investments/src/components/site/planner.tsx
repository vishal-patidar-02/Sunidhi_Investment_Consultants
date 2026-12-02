import { useState } from "react";
import { GraduationCap, Palmtree, Sparkles, TrendingUp } from "lucide-react";
import { Container } from "@/components/layout";
import { projectSIP, formatINR } from "@/lib/planning";
import { requestConsultation } from "@/lib/contact-intent";

const goals = [
  { label: "Build my wealth", service: "SIP Planning", icon: TrendingUp },
  {
    label: "My child’s education",
    service: "Child Education Planning",
    icon: GraduationCap,
  },
  { label: "My retirement", service: "Retirement Planning", icon: Palmtree },
];
export function Planner() {
  const [goal, setGoal] = useState(0);
  const [monthly, setMonthly] = useState(5000);
  const [years, setYears] = useState(10);
  const [rate, setRate] = useState(10);
  const result = projectSIP(monthly, years, rate);
  const investedPercent = Math.round((result.invested / result.total) * 100);
  return (
    <section id="planner" className="planner-section section-space">
      <Container>
        <div className="section-intro">
          <div>
            <p className="eyebrow">
              <span /> FROM “ONE DAY” TO A PLAN
            </p>
            <h2 className="section-heading">
              What are you
              <br />
              <em>looking forward to?</em>
            </h2>
          </div>
          <p>
            See how a monthly investing habit could support your next chapter.
            Start exploring, then build a plan with Smita.
          </p>
        </div>
        <div className="planner-card">
          <div className="planner-inputs">
            <div
              className="goal-selector"
              role="group"
              aria-label="Choose your financial goal"
            >
              {goals.map(({ label, icon: Icon }, index) => (
                <button
                  key={label}
                  onClick={() => setGoal(index)}
                  aria-pressed={goal === index}
                  className={goal === index ? "selected" : ""}
                >
                  <Icon size={17} />
                  {label}
                </button>
              ))}
            </div>
            <div className="planner-control">
              <label htmlFor="monthly-sip">Monthly investment</label>
              <output htmlFor="monthly-sip">{formatINR(monthly)}</output>
              <input
                id="monthly-sip"
                type="range"
                min="500"
                max="50000"
                step="500"
                value={monthly}
                onChange={(event) => setMonthly(Number(event.target.value))}
                aria-valuetext={formatINR(monthly)}
              />
              <div>
                <span>₹500</span>
                <span>₹50,000</span>
              </div>
            </div>
            <div className="planner-control">
              <label htmlFor="investment-years">Time to grow</label>
              <output htmlFor="investment-years">{years} years</output>
              <input
                id="investment-years"
                type="range"
                min="1"
                max="30"
                value={years}
                onChange={(event) => setYears(Number(event.target.value))}
                aria-valuetext={`${years} years`}
              />
              <div>
                <span>1 year</span>
                <span>30 years</span>
              </div>
            </div>
            <div className="planner-control">
              <label htmlFor="assumed-rate">Assumed annual return</label>
              <output htmlFor="assumed-rate">{rate}%</output>
              <input
                id="assumed-rate"
                type="range"
                min="0"
                max="18"
                step="0.5"
                value={rate}
                onChange={(event) => setRate(Number(event.target.value))}
                aria-valuetext={`${rate} percent`}
              />
              <div>
                <span>0%</span>
                <span>18%</span>
              </div>
            </div>
          </div>
          <div className="planner-result">
            <p className="eyebrow">YOUR ILLUSTRATIVE POSSIBILITY</p>
            <div
              className="planner-total"
              aria-live="polite"
              aria-atomic="true"
            >
              {formatINR(result.total)}
            </div>
            <p className="planner-result-subtitle">
              Potential value over {years} years
            </p>
            <div
              className="projection-ring"
              style={{
                background: `conic-gradient(var(--gold-light) 0% ${100 - investedPercent}%, #718ba5 ${100 - investedPercent}% 100%)`,
              }}
              role="img"
              aria-label={`${formatINR(result.invested)} invested and ${formatINR(result.growth)} illustrative growth`}
            >
              <div>
                <Sparkles size={25} />
                <span>
                  Every month
                  <br />
                  makes a difference.
                </span>
              </div>
            </div>
            <div className="projection-breakdown">
              <div>
                <span className="investment-dot" />
                You invest<strong>{formatINR(result.invested)}</strong>
              </div>
              <div>
                <span className="growth-dot" />
                Illustrative growth<strong>{formatINR(result.growth)}</strong>
              </div>
            </div>
            <button
              className="button-gold"
              onClick={() =>
                requestConsultation(
                  goals[goal].service,
                  `I would like to discuss ${goals[goal].label.toLowerCase()}. I explored a monthly investment of ${formatINR(monthly)} over ${years} years using an illustrative ${rate}% annual assumption.`,
                )
              }
            >
              Let’s talk about this goal
            </button>
          </div>
        </div>
        <p className="planner-disclaimer">
          An illustration, not a prediction or recommendation. Assumes monthly
          compounding and contributions at the start of each month; excludes
          taxes, fees and inflation. Actual returns can vary and may be
          negative. Mutual fund investments are subject to market risks.
        </p>
      </Container>
    </section>
  );
}
