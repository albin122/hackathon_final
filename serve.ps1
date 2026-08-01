$port = 8085
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
try {
    $listener.Start()
    Write-Host "Nurtura Server running at http://localhost:$port/"
} catch {
    $port = 8090
    $listener = New-Object System.Net.HttpListener
    $listener.Prefixes.Add("http://localhost:$port/")
    $listener.Start()
    Write-Host "Nurtura Server running at http://localhost:$port/"
}

$scriptDir = $PSScriptRoot
if (-not $scriptDir) { $scriptDir = Get-Location }

while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        $localPath = $request.Url.LocalPath.TrimStart('/')
        if ([string]::IsNullOrWhiteSpace($localPath)) {
            $localPath = "index.html"
        }

        $filePath = Join-Path $scriptDir $localPath

        if (-not (Test-Path $filePath -PathType Leaf)) {
            if (Test-Path (Join-Path $scriptDir "public\$localPath") -PathType Leaf) {
                $filePath = Join-Path $scriptDir "public\$localPath"
            } else {
                $filePath = Join-Path $scriptDir "index.html"
            }
        }

        $bytes = [System.IO.File]::ReadAllBytes($filePath)
        $response.ContentLength64 = $bytes.Length

        if ($filePath.EndsWith(".html")) {
            $response.ContentType = "text/html; charset=utf-8"
        } elseif ($filePath.EndsWith(".js")) {
            $response.ContentType = "application/javascript; charset=utf-8"
        } elseif ($filePath.EndsWith(".css")) {
            $response.ContentType = "text/css; charset=utf-8"
        } elseif ($filePath.EndsWith(".png")) {
            $response.ContentType = "image/png"
        } elseif ($filePath.EndsWith(".jpg") -or $filePath.EndsWith(".jpeg")) {
            $response.ContentType = "image/jpeg"
        } elseif ($filePath.EndsWith(".svg")) {
            $response.ContentType = "image/svg+xml"
        } elseif ($filePath.EndsWith(".json")) {
            $response.ContentType = "application/json; charset=utf-8"
        }

        $response.OutputStream.Write($bytes, 0, $bytes.Length)
        $response.OutputStream.Close()
    } catch {
        # continue loop
    }
}
