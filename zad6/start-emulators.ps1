
$portableJava = Join-Path $env:LOCALAPPDATA 'Temp\firebase-zad3-java21\jdk-21.0.13+9-jre'
if (Test-Path $portableJava) {
    $env:JAVA_HOME = $portableJava
    $env:Path = "$portableJava\bin;$env:Path"
}

Set-Location $PSScriptRoot
firebase emulators:start --project demo-zad6
