# Run interactively with GitHub CLI signed in as an administrator of the four projects.
$ErrorActionPreference = 'Stop'
$repos = 'zenstream', 'zenstream-mobile', 'zenstream-desktop', 'zenstream-orchestrator'
$secret = Read-Host 'Paste the site-only fine-grained token (Actions read/write)' -AsSecureString
try {
    $credential = [PSCredential]::new('site', $secret)
    if (-not $credential.GetNetworkCredential().Password.StartsWith('github_pat_')) {
        throw 'Expected a GitHub fine-grained personal access token.'
    }
    foreach ($repo in $repos) {
        $credential.GetNetworkCredential().Password | gh secret set ZENSTREAM_SITE_ACTIONS_TOKEN --repo "Loco-CTO/$repo"
        if ($LASTEXITCODE -ne 0) { throw "Failed to store secret for $repo" }
        Write-Host "Configured $repo"
    }
} finally {
    $credential = $null
    $secret.Dispose()
}
