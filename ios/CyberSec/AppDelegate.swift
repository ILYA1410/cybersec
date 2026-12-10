import UIKit
import WebKit

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    var window: UIWindow?

    func application(
        _ application: UIApplication,
        didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
    ) -> Bool {
        let window = UIWindow(frame: UIScreen.main.bounds)
        window.rootViewController = GameController()
        window.makeKeyAndVisible()
        self.window = window
        return true
    }
}

final class GameController: UIViewController, WKNavigationDelegate {
    private let background = UIColor(red: 24 / 255, green: 41 / 255, blue: 48 / 255, alpha: 1)
    private let store = ProgressStore()
    private let page = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "web")

    override var preferredStatusBarStyle: UIStatusBarStyle { .lightContent }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = background
        guard let page = page else {
            let label = UILabel(frame: view.bounds.insetBy(dx: 24, dy: 24))
            label.text = "The game files are missing."
            label.textColor = .white
            label.textAlignment = .center
            label.numberOfLines = 0
            label.autoresizingMask = [.flexibleWidth, .flexibleHeight]
            view.addSubview(label)
            return
        }

        let config = WKWebViewConfiguration()
        config.websiteDataStore = .nonPersistent()
        config.userContentController.add(store, name: ProgressStore.channel)
        config.userContentController.add(store, name: ProgressStore.languageChannel)
        config.userContentController.addUserScript(WKUserScript(
            source: store.startupScript, injectionTime: .atDocumentStart, forMainFrameOnly: true
        ))
        let browser = WKWebView(frame: view.bounds, configuration: config)
        browser.backgroundColor = background
        browser.underPageBackgroundColor = background
        browser.isOpaque = false
        browser.scrollView.contentInsetAdjustmentBehavior = .never
        browser.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        browser.navigationDelegate = self
        view.addSubview(browser)
        browser.loadFileURL(page, allowingReadAccessTo: page.deletingLastPathComponent())
    }

    func webView(
        _ webView: WKWebView,
        decidePolicyFor navigationAction: WKNavigationAction,
        decisionHandler: @escaping (WKNavigationActionPolicy) -> Void
    ) {
        decisionHandler(navigationAction.request.url == page && navigationAction.targetFrame?.isMainFrame == true
            ? .allow : .cancel)
    }
}

final class ProgressStore: NSObject, WKScriptMessageHandler {
    static let channel = "gameProgress"
    static let languageChannel = "gameLanguage"
    private let key = "cybershield.progress.v1"
    private let languageKey = "cybersec.language.v1"

    var startupScript: String {
        let entries = UserDefaults.standard.stringArray(forKey: key) ?? []
        let data = (try? JSONEncoder().encode(entries)) ?? Data("[]".utf8)
        let json = String(decoding: data, as: UTF8.self)
        let language = UserDefaults.standard.string(forKey: languageKey) == "ru" ? "ru" : "en"
        return """
        (() => {
            let progress = JSON.stringify(\(json));
            let language = '\(language)';
            window.cyberNative = Object.freeze({
                read: () => progress,
                write: data => {
                    window.webkit.messageHandlers.gameProgress.postMessage(data);
                    progress = data;
                },
                readLanguage: () => language,
                writeLanguage: value => {
                    window.webkit.messageHandlers.gameLanguage.postMessage(value);
                    language = value;
                }
            });
        })();
        """
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame, message.frameInfo.request.url?.isFileURL == true else { return }
        if message.name == Self.languageChannel {
            guard let language = message.body as? String, language == "en" || language == "ru" else { return }
            UserDefaults.standard.set(language, forKey: languageKey)
            return
        }
        guard message.name == Self.channel,
              let body = message.body as? String, body.utf8.count <= 8192,
              let entries = try? JSONDecoder().decode([String].self, from: Data(body.utf8))
        else { return }

        UserDefaults.standard.set(entries, forKey: key)
    }
}
