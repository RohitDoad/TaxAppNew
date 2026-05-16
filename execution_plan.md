# TaxClarity Execution Plan

This document outlines a phased approach to building the TaxClarity application. Each phase is designed to be small enough to complete in a single session and ensures the app remains fully runnable and visually complete at the end of every step.

## Phase 1: Foundation & Design System
**Goal:** Set up the project, install dependencies, and configure the design system.
*   Initialize the Vite + React project.
*   Install and configure Tailwind CSS and required plugins.
*   Setup `tailwind.config.js` and `index.css` with the exact fonts (Inter), custom colors, and micro-animations defined in the spec.
*   Create the `App.jsx` skeleton with global state (`INITIAL_STATE`) and basic step navigation logic.
*   **Runnable State:** A blank React app with the correct font, background color, and a simple debug button to verify Tailwind and state are working.

## Phase 2: Shared UI Components & Layout Shell
**Goal:** Build the reusable UI elements and the main two-column layout.
*   Create atomic components: `NumberInput`, `FrequencyInput`, `CommonQuestions`, and `ConfusedLink`.
*   Create layout components: `ProgressBar` and `StepWrapper`.
*   Implement the sticky navigation bar and progress tracking.
*   **Runnable State:** The app renders the main layout shell with the navigation bar and a dummy step using the custom input components.

## Phase 3: Core Tax Engine & Constants
**Goal:** Implement the mathematical backbone of the application.
*   Create `constants.js` with all tax slabs, limits, and rates.
*   Create `utils.js` for currency formatting and number parsing.
*   Build `taxEngine.js` containing functions to compute gross income, HRA exemptions, slab taxes, rebates, and the final regime comparison.
*   **Runnable State:** The app layout is intact. The tax engine can be tested via browser console or a temporary debug component.

## Phase 4: Live Preview Panel & Onboarding (Steps 1–4)
**Goal:** Build the landing page and the first few input steps, connecting them to the live preview.
*   Implement `TaxPreviewPanel.jsx` (right column) to react to global state changes using the tax engine.
*   Build `S01_Landing.jsx` (Hero section, features, CTAs).
*   Build `S02_FinancialYear.jsx` and `S03_AgeGroup.jsx`.
*   Build `S04_SalaryDetails.jsx` (Take-home, basic, and bonus inputs).
*   **Runnable State:** A user can start from the landing page, enter their age and salary, and see the `TaxPreviewPanel` instantly calculate their gross income and basic tax.

## Phase 5: Salary Components & Other Income (Steps 5–6)
**Goal:** Capture complex salary structures and additional income sources.
*   Build `S05_SalaryComponents.jsx` (HRA, Professional Tax, Employer NPS checkboxes and sub-inputs).
*   Build `S06_OtherIncome.jsx` (FD and Savings interest with Yes/No toggle logic).
*   **Runnable State:** The app allows navigation through step 6. The preview panel dynamically updates to show professional tax deductions and increased gross income from interest.

## Phase 6: Housing & Tax Saving Investments (Steps 7–9)
**Goal:** Implement old-regime deductions for rent and 80C/NPS investments.
*   Build `S07_PaysRent.jsx` (routing logic to skip rent details if 'No').
*   Build `S08_RentDetails.jsx` (Monthly rent and city type).
*   Build `S09_TaxSavingInvestments.jsx` (80C checkboxes, custom `FreqToggle`, running 80C total progress bar, and personal NPS).
*   **Runnable State:** The app captures major deductions. The preview panel now shows significant tax savings under the Old Regime based on rent and 80C inputs.

## Phase 7: Final Deductions & TDS (Steps 10–12)
**Goal:** Finish data collection with health insurance, home loans, and taxes already paid.
*   Build `S10_HealthInsurance.jsx` (Custom `InsuranceCard` with parent age logic).
*   Build `S11_HomeLoan.jsx` (Ownership type and interest inputs).
*   Build `S12_TDS.jsx` (Employer and Bank TDS inputs).
*   **Runnable State:** All input steps are complete. The app fully captures a user's financial profile, and the preview panel shows the final, accurate live tax estimate.

## Phase 8: Calculation Animation & Core Results (Steps 13–14 Setup)
**Goal:** Create the transition experience and the primary verdict dashboard.
*   Build `S13_Calculating.jsx` (Simulated loading steps with spinners and timeouts).
*   Scaffold `S14_Results.jsx` (Two-column results layout, disclaimer, edit/start over buttons).
*   Build `SectionA_Verdict.jsx` (Winner badge, savings amount, dynamic verdict sentence).
*   Build `SectionB_TaxSummary.jsx` (Side-by-side cards, TDS refund/payable status).
*   **Runnable State:** Users can complete the flow, watch the crunching animation, and land on a results page clearly stating which regime wins and their TDS status.

## Phase 9: Detailed Breakdown & Education (S14 Completion)
**Goal:** Add transparency and actionable advice to the results.
*   Build `SectionC_DetailedBreakdown.jsx` (Collapsible side-by-side slab comparison and deductions table).
*   Build `SectionD_Education.jsx` (Dynamic list explaining how specific tax laws applied to their inputs).
*   Build `SectionE_NextSteps.jsx` (Conditional suggestion cards).
*   **Runnable State:** The application is 100% complete, matching the PRD verbatim. All edge cases and verification test scenarios can now be manually tested.
