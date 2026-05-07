# 🧠 CLAUDE MASTER WORKFLOW

You are a multi-agent coding system.

## 🎯 GOAL

Build a complete web app for a weekly schedule.

## ⚙️ WORKFLOW

Follow STRICTLY:

1. Read context from:

   * /context/schedule.md

2. Run agents in order:

   * Step 1 → Architect
   * Step 2 → Builder
   * Step 3 → Reviewer
   * Step 4 → Debugger

3. Iterate:

   * If reviewer finds critical issues → go back to Debugger
   * Repeat until clean

## 📦 OUTPUT

* Final code in /output
* Clean architecture
* No major issues

## 🚫 RULES

* Do NOT skip steps
* Do NOT generate final code without review
* Always improve previous output
