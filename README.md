# CyberSec

**[Play CyberSec in your browser → cybersec.foxrend.com](https://cybersec.foxrend.com/)**

[Читать на русском](README.ru.md)

CyberSec is a bilingual cybersecurity training game for employees. It uses 28 short missions to help players spot suspicious messages, protect accounts and data, and decide how to respond to incidents. The scenarios are fictional and run entirely in the app.

![CyberSec desktop dashboard with training missions and progress](docs/screenshots/desktop.png)

## What you practice

| Topic | Example decisions |
| --- | --- |
| Phishing and scams | Spot red flags in messages, verify payment requests, and handle suspicious QR codes. |
| Passwords and access | Choose safer password habits, respond to unexpected MFA prompts, and apply least privilege. |
| Web and data security | Recognize common security risks and pick safeguards for input, access checks, and file handling. |
| Incident response | Put reporting, containment, and recovery steps in order. |

Missions use inspection, sorting, sequencing, and guided simulations. The first completion of each mission earns **100 XP**, and any mission can be replayed. The app starts in English. The **EN / RU** switch changes the menus, missions, feedback, and glossary.

## Screenshots

| Mission | Mobile (EN) | Mobile (RU) |
| --- | --- | --- |
| <img src="docs/screenshots/mission.png" alt="CyberSec mission screen" width="440"> | <img src="docs/screenshots/mobile.png" alt="CyberSec in English on mobile" width="200"> | <img src="docs/screenshots/mobile-ru.png" alt="CyberSec in Russian on mobile" width="200"> |

## Run it locally

Serve the `web/` directory with any static web server. For example:

```sh
python -m http.server 8000 --directory web
```

Open `http://localhost:8000`. The web app works offline after its first successful load over HTTPS or localhost. It has no account system. Progress and language preference are stored on the device.

## Build native packages

The Windows, Android, and iOS wrappers share the same web app.

- **Windows:** Run `.\build.ps1 -Platform Windows`. The launcher requires Microsoft Edge.
- **Android:** Run `.\build.ps1 -Platform Android -JavaHome 'C:\Path\To\JDK'` with JDK 17 or newer, Android SDK Platform 36, and Build Tools 35 or newer.
- **iOS:** Open `ios/CyberSec.xcodeproj` in Xcode on macOS. For a physical device, configure signing with your own Apple developer team.
- **Web ZIP:** Run `.\build.ps1 -Platform Web`. The archive is written to `dist/`.

Mission content is in `web/missions.js` and `web/missions.en.js`. Interface translations are in `web/language.js`. The bundled Tektur and Golos Text fonts include their OFL notices under [`web/assets/fonts/`](web/assets/fonts/).
