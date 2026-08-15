/**
 * GitHub Collaborator Invite Utility
 *
 * Sends a repository collaborator invitation via the GitHub REST API.
 * Used by the Creem webhook handler to grant repo access after purchase.
 *
 * @see https://docs.github.com/en/rest/collaborators/collaborators#add-a-repository-collaborator
 */
import dns from "dns";

// Fix for Node.js 18+ fetch hanging on IPv6 networks
dns.setDefaultResultOrder("ipv4first");

interface InviteResult {
  success: boolean;
  status: number;
  message: string;
}

/**
 * Invite a GitHub user as a collaborator to the configured private repository.
 *
 * @param githubUsername - The buyer's GitHub username
 * @param permission - Repository permission level (default: "pull" — read-only)
 * @returns InviteResult with success status and message
 */
export async function inviteCollaborator(
  githubUsername: string,
  permission: "pull" | "push" | "admin" | "maintain" | "triage" = "pull"
): Promise<InviteResult> {
  const pat = process.env.GITHUB_PAT;
  const owner = process.env.GITHUB_REPO_OWNER;
  const repo = process.env.GITHUB_REPO_NAME;

  if (!pat || !owner || !repo) {
    console.error(
      "[github] Missing env vars: GITHUB_PAT, GITHUB_REPO_OWNER, or GITHUB_REPO_NAME"
    );
    return {
      success: false,
      status: 500,
      message: "Server misconfiguration: missing GitHub environment variables",
    };
  }

  const url = `https://api.github.com/repos/${owner}/${repo}/collaborators/${githubUsername}`;

  try {
    const response = await fetch(url, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${pat}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "Content-Type": "application/json",
        "User-Agent": "Vibe44-Webhook-App",
      },
      body: JSON.stringify({ permission }),
    });

    // 201 = invitation created, 204 = already a collaborator
    if (response.status === 201) {
      console.log(
        `[github] ✓ Invitation sent to @${githubUsername} (${permission})`
      );
      return {
        success: true,
        status: 201,
        message: `Invitation sent to @${githubUsername}`,
      };
    }

    if (response.status === 204) {
      console.log(
        `[github] ✓ @${githubUsername} is already a collaborator`
      );
      return {
        success: true,
        status: 204,
        message: `@${githubUsername} is already a collaborator`,
      };
    }

    // Error cases
    const errorBody = await response.text();
    console.error(
      `[github] ✗ Failed to invite @${githubUsername}: ${response.status} — ${errorBody}`
    );
    return {
      success: false,
      status: response.status,
      message: `GitHub API error: ${response.status}`,
    };
  } catch (error) {
    console.error("[github] ✗ Network error inviting collaborator:", error);
    return {
      success: false,
      status: 500,
      message: "Network error calling GitHub API",
    };
  }
}
