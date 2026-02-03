Contributing to NotScam
First off, thanks for working on this! To keep our "Digital Shield" for seniors reliable and clean, please follow these guidelines.

Branching Strategy
Always create a new branch for features or fixes. Do not push directly to main.

Naming Convention:

feat/feature-name (for new things like feat/voice-alerts)

fix/bug-name (for fixing issues like fix/api-404-error)

docs/update-name (for documentation)

Workflow
Pull the latest changes from main before starting.

Commit with clear messages (e.g., git commit -m "Add high-contrast mode for accessibility").

Push your branch and open a Pull Request (PR).

Review: Let the other person take a quick look before merging to ensure the server logic remains stable.

Code Standards
Security: Never commit the .env file. Check that it is listed in .gitignore.

Accessibility: Ensure all new UI elements support the Dynamic Magnifier logic.

Testing: Run node server.js locally to ensure the Gemini 3 API connection is active before pushing.

Reporting Issues
If you find a bug but don't have time to fix it immediately, open an Issue in the GitHub tab with:

What happened.

A screenshot of the console error (like that 404 we saw!).
