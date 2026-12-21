# Optional GitHub App adapter

This is a local, read-only adapter for the RTARDGPT framework. The website and Markdown files work without it. The adapter prepares a project brief containing the selected repository name, default branch, visibility and archived status. It does not read source files, issue bodies, collaborator information, or secrets. It does not change the repository.

## Registration and use

1. Open [registration.json](registration.json) and follow its registration URL to review a private GitHub App configuration owned by your own account. Metadata read-only is sufficient. No webhooks, OAuth, or write permissions are requested. Confirm the actual settings before registering. The name may need to change if already taken.
2. Install your app on a specific repository you intend to inspect. Select individual repositories. Generate a private key using GitHub's app settings. Store the key outside this project, with restrictive access; never upload it to GitHub or share it with an assistant.
3. With Node.js 22 or newer and no added packages, run locally (replace the sample values with your own):

```sh
RTARDGPT_APP_ID=12345 RTARDGPT_KEY_FILE=/path/to/your/private-key.pem node project-context.mjs your-account/your-repo
```

The brief is written to stdout only. It may contain private metadata, so decide where to save or share it. A failed GitHub request stops the adapter. No token or raw API response is printed. The key stays local. No persistent service or database is needed.

The adapter generates a short-lived JWT, checks the installation for the exact repository, requests a metadata-only installation token narrowed to that repository and reads repository metadata. Test using a disposable, explicitly selected repository before relying on the result.

## Development verification

```sh
node --test project-context.test.mjs
```

Tests use generated disposable keys and mock API responses. They do not register an app, read any actual GitHub repository, or prove live API behavior. Real registration and installation remain separate, owner-controlled actions.

## Reference

- [GitHub App registration parameters](https://docs.github.com/en/apps/sharing-github-apps/registering-a-github-app-using-url-parameters)
- [Installation access tokens](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-an-installation-access-token-for-a-github-app)

The RTARDGPT repository license applies, including exclusions and notice requirements.
