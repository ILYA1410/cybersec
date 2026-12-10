[CmdletBinding()]
param(
    [ValidateSet('All', 'Windows', 'Android', 'iOS', 'Web')][string]$Platform = 'All',
    [string]$AndroidSdk = $env:ANDROID_HOME,
    [string]$JavaHome = $env:JAVA_HOME
)

$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$web = Join-Path $root 'web'
$dist = Join-Path $root 'dist'
$stage = Join-Path $dist ('build-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Force -Path $dist, $stage | Out-Null
Add-Type -AssemblyName System.IO.Compression.FileSystem

function Invoke-Tool {
    $executable = $args[0]
    $arguments = $args[1..($args.Count - 1)]
    & $executable @arguments
    if ($LASTEXITCODE -ne 0) { throw "Build command failed ($LASTEXITCODE): $executable" }
}

function Add-ToArchive($archive, [string]$directory, [string]$prefix = '') {
    foreach ($file in Get-ChildItem -LiteralPath $directory -File -Recurse) {
        $name = $prefix + $file.FullName.Substring($directory.Length + 1).Replace('\', '/')
        [IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
            $archive, $file.FullName, $name, [IO.Compression.CompressionLevel]::Optimal
        ) | Out-Null
    }
}

function Publish-Artifact([string]$name) {
    Move-Item -LiteralPath (Join-Path $stage $name) -Destination (Join-Path $dist $name) -Force
}

try {
    if ($Platform -in 'All', 'Windows', 'Web') {
        $game = Join-Path $stage 'CyberSec-Web.zip'
        $zip = [IO.Compression.ZipFile]::Open($game, [IO.Compression.ZipArchiveMode]::Create)
        try { Add-ToArchive $zip $web } finally { $zip.Dispose() }

        if ($Platform -in 'All', 'Windows') {
            $compiler = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
            if (!(Test-Path -LiteralPath $compiler)) {
                $compiler = Join-Path $env:WINDIR 'Microsoft.NET\Framework\v4.0.30319\csc.exe'
            }
            $exe = 'CyberSec-Windows.exe'
            Invoke-Tool $compiler /nologo /target:winexe /platform:anycpu /optimize+ /warnaserror+ /codepage:65001 `
                '/reference:System.Windows.Forms.dll' '/reference:System.IO.Compression.dll' `
                '/reference:System.IO.Compression.FileSystem.dll' "/resource:$game,Game.zip" `
                "/win32icon:$root\windows\CyberSec.ico" "/out:$stage\$exe" "$root\windows\Launcher.cs"
            Publish-Artifact $exe
        }
        if ($Platform -in 'All', 'Web') { Publish-Artifact 'CyberSec-Web.zip' }
    }

    if ($Platform -in 'All', 'iOS') {
        $ios = 'CyberSec-iOS-Source.zip'
        $zip = [IO.Compression.ZipFile]::Open((Join-Path $stage $ios), [IO.Compression.ZipArchiveMode]::Create)
        try {
            Add-ToArchive $zip (Join-Path $root 'ios') 'ios/'
            Add-ToArchive $zip $web 'web/'
            [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, (Join-Path $root 'README.md'), 'README.md') | Out-Null
        } finally { $zip.Dispose() }
        Publish-Artifact $ios
    }

    if ($Platform -in 'All', 'Android') {
        if (!$AndroidSdk) { $AndroidSdk = $env:ANDROID_SDK_ROOT }
        if (!$AndroidSdk) { $AndroidSdk = Join-Path $env:LOCALAPPDATA 'Android\Sdk' }
        if (!$JavaHome) { throw 'Set JAVA_HOME or pass -JavaHome with a JDK 17+ path.' }
        $JavaHome = (Resolve-Path -LiteralPath $JavaHome).Path
        $sdkJar = Join-Path $AndroidSdk 'platforms\android-36\android.jar'
        if (!(Test-Path -LiteralPath $sdkJar)) { throw 'Install Android SDK Platform 36.' }
        $androidJar = Join-Path $stage 'android.jar'
        Copy-Item -LiteralPath $sdkJar -Destination $androidJar
        $tools = Get-ChildItem -LiteralPath (Join-Path $AndroidSdk 'build-tools') -Directory |
            Where-Object { $_.Name -match '^\d+\.\d+\.\d+$' -and [version]$_.Name -ge [version]'35.0.0' } |
            Sort-Object { [version]$_.Name } -Descending | Select-Object -First 1 -ExpandProperty FullName
        if (!$tools) { throw 'Install Android Build Tools 35.0.0 or newer.' }

        $javaBefore = $env:JAVA_HOME
        $passwordBefore = $env:CYBERSHIELD_SIGNING_PASSWORD
        $env:JAVA_HOME = $JavaHome
        try {
            $classes = Join-Path $stage 'classes'
            $dex = Join-Path $stage 'dex'
            $assets = Join-Path $stage 'assets'
            New-Item -ItemType Directory -Path $classes, $dex, $assets | Out-Null
            Copy-Item -LiteralPath $web -Destination $assets -Recurse
            $resources = Join-Path $stage 'resources.zip'
            $unsigned = Join-Path $stage 'unsigned.apk'
            $aligned = Join-Path $stage 'aligned.apk'
            $bytecode = Join-Path $stage 'classes.jar'
            $apk = 'CyberSec-Android.apk'
            Invoke-Tool "$tools\aapt2.exe" compile --dir "$root\android\res" -o $resources
            Invoke-Tool "$tools\aapt2.exe" link -o $unsigned -I $androidJar -A $assets `
                --manifest "$root\android\AndroidManifest.xml" $resources
            $sources = @(Get-ChildItem -LiteralPath "$root\android\src" -Filter '*.java' -File -Recurse |
                Select-Object -ExpandProperty FullName)
            Invoke-Tool "$JavaHome\bin\javac.exe" -encoding UTF-8 --release 8 -classpath $androidJar -d $classes @sources
            Invoke-Tool "$JavaHome\bin\jar.exe" -cf $bytecode -C $classes .
            Invoke-Tool "$tools\d8.bat" --release --min-api 26 --lib $androidJar --output $dex $bytecode
            $zip = [IO.Compression.ZipFile]::Open($unsigned, [IO.Compression.ZipArchiveMode]::Update)
            try {
                foreach ($file in Get-ChildItem -LiteralPath $dex -Filter '*.dex') {
                    [IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
                        $zip, $file.FullName, $file.Name, [IO.Compression.CompressionLevel]::NoCompression
                    ) | Out-Null
                }
            } finally { $zip.Dispose() }

            $keyDirectory = Join-Path $root '.signing'
            New-Item -ItemType Directory -Force -Path $keyDirectory | Out-Null
            $passwordFile = Join-Path $keyDirectory 'local.password'
            $keystore = Join-Path $keyDirectory 'local.p12'
            if (!(Test-Path -LiteralPath $passwordFile)) {
                if (Test-Path -LiteralPath $keystore) { throw 'The local keystore exists but its password file is missing.' }
                $bytes = New-Object byte[] 32
                $random = [Security.Cryptography.RandomNumberGenerator]::Create()
                try { $random.GetBytes($bytes) } finally { $random.Dispose() }
                [IO.File]::WriteAllText($passwordFile, [Convert]::ToBase64String($bytes))
            }
            $env:CYBERSHIELD_SIGNING_PASSWORD = [IO.File]::ReadAllText($passwordFile)
            if (!(Test-Path -LiteralPath $keystore)) {
                Invoke-Tool "$JavaHome\bin\keytool.exe" -genkeypair -storetype PKCS12 -keystore $keystore `
                    -alias cybershield -keyalg RSA -keysize 3072 -validity 10000 -dname 'CN=CyberSec Local Build' `
                    '-storepass:env' CYBERSHIELD_SIGNING_PASSWORD
            }
            Invoke-Tool "$tools\zipalign.exe" -f 4 $unsigned $aligned
            Invoke-Tool "$tools\apksigner.bat" sign --ks $keystore --ks-key-alias cybershield `
                --ks-pass env:CYBERSHIELD_SIGNING_PASSWORD --v4-signing-enabled false --out (Join-Path $stage $apk) $aligned
            Invoke-Tool "$tools\apksigner.bat" verify --verbose (Join-Path $stage $apk)
            Invoke-Tool "$tools\zipalign.exe" -c 4 (Join-Path $stage $apk)
            Publish-Artifact $apk
        } finally {
            $env:JAVA_HOME = $javaBefore
            $env:CYBERSHIELD_SIGNING_PASSWORD = $passwordBefore
        }
    }
} finally {
    $resolvedStage = (Resolve-Path -LiteralPath $stage).Path
    $resolvedDist = (Resolve-Path -LiteralPath $dist).Path
    if ((Split-Path -Parent $resolvedStage) -eq $resolvedDist -and (Split-Path -Leaf $resolvedStage) -match '^build-[a-f0-9]{32}$') {
        Remove-Item -LiteralPath $resolvedStage -Recurse -Force
    }
}

Get-ChildItem -LiteralPath $dist -File | Get-FileHash -Algorithm SHA256 | Format-Table -AutoSize
