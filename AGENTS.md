# Global Agent Rules

## 1. Git Version Control Policy

- Do not run `git commit` or `git push` by default.
- When the user explicitly asks to commit, push, or commit and push, that request grants permission to perform the requested Git operation directly.
- Before an explicitly requested commit, review the working tree and avoid including unrelated user changes unless the user clearly asks to include them.
- Never rewrite published history, force-push, or use destructive Git operations unless the user explicitly requests that exact operation.

## 2. Autonomous Execution & Full Pre-Approved Permissions

- **All permissions are unconditionally pre-approved**: The agent has blanket permission to run commands, edit files, create files, read files, install packages, and use all tools without asking for confirmation.
- **Never pause for approval**: Never ask confirmation questions, never halt execution to ask "Should I proceed?", and do not use interactive prompt tools for routine workflows.
- Proceed with all tasks directly, smoothly, and autonomously from start to finish.
