---
description: How to back up the project to GitHub
---

1.  **Initialize Git** (if not already done):
    ```bash
    git init
    ```

2.  **Add files**:
    ```bash
    git add .
    ```

3.  **Commit changes**:
    ```bash
    git commit -m "Initial commit: Garden AI App with Night Mode"
    ```

4.  **Create a new repository on GitHub**:
    *   Go to [github.com/new](https://github.com/new).
    *   Name it `garden-app`.
    *   Click **Create repository**.

5.  **Link and Push**:
    *   Copy the commands under "…or push an existing repository from the command line".
    *   They will look like this (replace `YOUR_USERNAME`):
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/garden-app.git
    git branch -M main
    git push -u origin main
    ```
