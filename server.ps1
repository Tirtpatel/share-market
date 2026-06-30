$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:8087/")
$baseDir = "C:\Users\patel\.gemini\antigravity-ide\scratch\stock-ai-platform"

try {
    $listener.Start()
    Write-Host "Server running on http://localhost:8087/"
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        $url = $request.Url.LocalPath
        
        # Security sanitize
        if ($url.Contains("..")) {
            $response.StatusCode = 403
            $response.Close()
            continue
        }
        
        if ($url -eq "/" -or $url -eq "") {
            $response.Redirect("http://localhost:8087/src/index.html")
            $response.Close()
            continue
        }
        
        $path = Join-Path $baseDir $url.TrimStart('/')
        
        if (Test-Path $path -PathType Leaf) {
            $bytes = [System.IO.File]::ReadAllBytes($path)
            $response.ContentLength64 = $bytes.Length
            
            # Content Type header
            if ($path.EndsWith(".html")) { $response.ContentType = "text/html; charset=utf-8" }
            elseif ($path.EndsWith(".css")) { $response.ContentType = "text/css" }
            elseif ($path.EndsWith(".js")) { $response.ContentType = "application/javascript" }
            elseif ($path.EndsWith(".json")) { $response.ContentType = "application/json" }
            elseif ($path.EndsWith(".png")) { $response.ContentType = "image/png" }
            elseif ($path.EndsWith(".jpg") -or $path.EndsWith(".jpeg")) { $response.ContentType = "image/jpeg" }
            elseif ($path.EndsWith(".svg")) { $response.ContentType = "image/svg+xml" }
            elseif ($path.EndsWith(".ico")) { $response.ContentType = "image/x-icon" }
            
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $response.StatusCode = 404
            $statusBytes = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $url")
            $response.OutputStream.Write($statusBytes, 0, $statusBytes.Length)
        }
        $response.Close()
    }
} catch {
    Write-Error $_
} finally {
    $listener.Close()
}
