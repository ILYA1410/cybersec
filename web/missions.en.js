'use strict';

const englishCategoryNames = {
  social: 'Phishing & scams',
  access: 'Passwords & access',
  web: 'Web vulnerabilities',
  data: 'Data & devices'
};

const englishMissionText = {
  inbox: {
    title: 'Phishing Detector',
    intro: 'Read the email and flag the signs of a scam.',
    prompt: 'What gives this fake email away?',
    message: {
      from: 'HR <updates@staff-notice.example>',
      subject: 'Urgent: confirm your details to get paid',
      body: 'Your payment will be cancelled in 15 minutes. Open the “Confirm” page and enter the password for your work email.',
      attachment: 'No attachments'
    },
    choices: ['Unfamiliar sender domain', 'Pressure to act before a deadline', 'Request for your email password', 'The email has no attachment'],
    lesson: 'A sender’s display name is easy to fake. Check the address and the request. Open the usual portal separately and report the email to your security team through an approved channel.'
  },
  brute: {
    title: 'Stop Password Guessing',
    intro: 'Handle a burst of failed logins and protect a work account.',
    prompt: 'Which rule protects the login page?',
    label: 'Login log: 40 failed attempts in a short time',
    choices: ['Require only a password', 'Slow down failed attempts and require a second factor', 'Send an email after someone signs in'],
    outcomes: [
      'Someone can keep trying passwords without a pause.',
      'Attempts slow down. A successful login also requires another form of verification.',
      'The email arrives after the login has already happened.'
    ],
    lesson: 'A brute-force attempt tries to guess a password through repeated attempts. Unique passwords, rate limits, and multi-factor authentication make account takeover harder.'
  },
  sql: {
    title: 'SQL Injection',
    intro: 'Follow search text from the form to the database.',
    prompt: 'How should the search feature pass the text to the database?',
    label: 'Search form → application → database',
    choices: ['Add search text directly to the database instruction', 'Pass search text as a separate parameter', 'Check only how long the text is'],
    outcomes: [
      'The boundary breaks down. The database may read part of the input as an instruction.',
      'The database runs a predefined operation. The search text remains a value.',
      'Even short input can be mistaken for part of an instruction.'
    ],
    lesson: 'SQL injection occurs when input can change the meaning of a database query. Parameterized queries separate the supplied values from the structure of the operation.'
  },
  xss: {
    title: 'Unexpected Code on a Page',
    intro: 'See why a comment should stay plain text.',
    prompt: 'How should the page display a comment?',
    label: 'Comment → website → a coworker’s browser',
    choices: ['Insert the comment as markup', 'Display the comment as plain text', 'Hide the author’s name'],
    outcomes: [
      'The browser may interpret someone’s input as part of the page.',
      'Readers can see the comment. Its characters cannot control the page.',
      'The name disappears. The page still handles the comment the same way.'
    ],
    lesson: 'Cross-site scripting (XSS) lets outside input affect a page. Use text APIs for plain text. When rich text is needed, use proven sanitization and protection suited to where the input appears.'
  },
  qr: {
    title: 'QR Code Trap',
    intro: 'Check an unexpected QR code on an office sign.',
    prompt: 'A sticker saying “Pay here” covers part of the cafeteria sign. What should you do?',
    choices: [
      'Pay if the page looks familiar',
      'Use the usual payment method and report the sticker',
      'Forward the QR code to the group chat for someone to check'
    ],
    lesson: 'A QR code hides its destination until someone scans it. Use a payment method you already know and report the suspected tampering through a work channel.'
  },
  mfa: {
    title: 'Unexpected Login Request',
    intro: 'Respond to an approval prompt you didn’t request.',
    prompt: 'Your phone asks you to approve a sign-in while you’re doing something else. What should you do?',
    choices: [
      'Approve it to dismiss the notification',
      'Reject it and report it through a trusted security channel',
      'Send the code to the person who says they work in support'
    ],
    lesson: 'Approving the prompt can give someone else access. Reject sign-in requests you didn’t initiate. Report repeated requests to your security team.'
  },
  voice: {
    title: 'A Call from “Support”',
    intro: 'Spot manipulation during a phone conversation.',
    prompt: 'Sort the statements and actions.',
    labels: ['Red flag', 'Safe action'],
    choices: [
      '“Tell me the one-time code.”', 'Call back using the number in the directory',
      '“Keep this to yourself while we work on it.”', 'Describe the call to the security team'
    ],
    lesson: 'A familiar voice or name can be impersonated. Call back using a verified number and keep one-time verification codes private.'
  },
  invoice: {
    title: 'Changed Payment Details',
    intro: 'Verify a supplier’s email before paying an invoice.',
    prompt: 'Put the payment verification steps in order.',
    choices: [
      'Hold the payment while you verify the request',
      'Update the payment details after approval',
      'Call the supplier at a number you already trust'
    ],
    lesson: 'Verify any new payment details through an independent channel. Use the usual approval process before making changes.'
  },
  passwords: {
    title: 'Password Vault',
    intro: 'Choose the habits that keep accounts safer.',
    prompt: 'Which group does each habit belong in?',
    labels: ['Improves security', 'Creates risk'],
    choices: [
      'A unique password for every service', 'The same password for work and an online shop',
      'An approved password manager', 'A list of passwords in an open work document'
    ],
    lesson: 'Reusing a password ties the security of several services together. An approved password manager helps you generate and store long, unique passwords.'
  },
  reuse: {
    title: 'A Leaked Password',
    intro: 'Reduce the risk of someone reusing stolen login details.',
    prompt: 'An online shop reports a password leak. You used the same password for work email. What should you do?',
    choices: [
      'Replace the reused passwords with unique ones and report it to security',
      'Add one character to the old password on every service',
      'Wait to see if someone signs in to your email'
    ],
    lesson: 'Someone can try credentials from one leak on another service. Replace shared passwords and follow your organization’s reporting procedure.'
  },
  guest: {
    title: 'Too Much Access',
    intro: 'Give an outside consultant only the permissions they need.',
    prompt: 'A consultant needs to read one document for two days. What should you grant?',
    choices: ['Read access to that document for two days', 'Editing access to the whole folder for a month', 'Project admin rights until the end of the quarter'],
    lesson: 'Least privilege limits the impact of mistakes and leaks. Give people the role they need for the specific resource and time period.'
  },
  blind: {
    title: 'Blind SQL Injection',
    intro: 'Learn how a page can reveal information indirectly.',
    prompt: 'Which change fixes the underlying problem?',
    label: 'The page shows a generic status. Input is still joined directly to a database instruction.',
    choices: ['Hide the detailed error text', 'Pass input as a separate parameter', 'Rename the form field'],
    outcomes: [
      'The page shows less detail, but the outcome may still depend on an altered operation.',
      'The input stays a value and cannot change the operation.',
      'The new field name leaves query handling unchanged.'
    ],
    lesson: 'With blind SQL injection, the database contents may be hidden while differences in behavior still reveal information. Fix the cause by separating data from the instruction.'
  },
  command: {
    title: 'Command Injection',
    intro: 'Keep an uploaded filename away from system commands.',
    prompt: 'How can the app resize an image safely?',
    label: 'Uploaded filename → image handler',
    choices: ['Join the filename to a shell command', 'Use an image-processing API without a shell', 'Change the upload button’s color'],
    outcomes: [
      'The input reaches a component that interprets system commands.',
      'The feature treats the filename and content as data in their own fields.',
      'The processing path stays the same.'
    ],
    lesson: 'Command injection happens when outside input becomes part of a system command. Use a structured call or library with validated parameters.'
  },
  csrf: {
    title: 'Action Without Consent',
    intro: 'Protect a signed-in user from a forged request.',
    prompt: 'How should the app protect a request to change a work email address?',
    label: 'An unrelated page tries to trigger an action in an app the user already has open.',
    choices: [
      'Check only that the user has an active session',
      'Check an anti-forgery token and ask for confirmation',
      'Show a warning after the change goes through'
    ],
    outcomes: [
      'The browser may attach the session automatically. The app has no confirmation of the user’s intent.',
      'The app verifies the request came through an authorized form, and the user confirms the sensitive change.',
      'The unwanted action changes the setting before the warning appears.'
    ],
    lesson: 'Cross-site request forgery (CSRF) uses an active session to trigger an unwanted action. Check the authenticity of the request and confirm sensitive changes.'
  },
  upload: {
    title: 'Trouble in the Upload Queue',
    intro: 'Review how a service accepts and stores photos.',
    prompt: 'How does each upload setting affect security?',
    labels: ['Reduces risk', 'Leaves a risk'],
    choices: [
      'Validate the allowed file type using its contents', 'Trust the filename extension alone',
      'Use generated names and store uploads outside executable locations', 'Let the server execute uploaded files'
    ],
    lesson: 'Safer uploads restrict file types and sizes, store uploads separately, and prevent uploaded files from running as code.'
  },
  inclusion: {
    title: 'Choosing a Page Template',
    intro: 'Limit template selection in a training portal.',
    prompt: 'Where should the portal get the page file?',
    label: 'The user selects “Help” or “Contact”',
    choices: [
      'Open whichever path the form sends',
      'Map the two buttons to two known templates',
      'Hide the filenames in the interface'
    ],
    outcomes: [
      'Untrusted input directly controls which file the application opens.',
      'The app can select only one of the approved files.',
      'The input still decides which file path is used.'
    ],
    lesson: 'When untrusted input decides which file to include, an app can expose or open data unexpectedly. Map the available choices to files the application already knows.'
  },
  idor: {
    title: 'Someone Else’s Ticket',
    intro: 'Check who can open a workplace support ticket.',
    prompt: 'How should the server return a ticket requested by number?',
    label: 'A signed-in employee requests a ticket record',
    choices: [
      'Check the employee’s permission for that ticket on every request',
      'Check only that the employee signed in',
      'Hide the button for tickets owned by someone else'
    ],
    outcomes: [
      'The server returns the record only to someone authorized to see it.',
      'The account is valid, but permission for that record hasn’t been checked.',
      'The button is hidden, but the server can still return the record.'
    ],
    lesson: 'Weak access control can expose records to someone who knows their identifiers. Signing in identifies a person. Authorization checks which actions and data that person is allowed to access.'
  },
  captcha: {
    title: 'Prove You’re Human',
    intro: 'See where a CAPTCHA helps and where account checks are still needed.',
    prompt: 'The password reset form already uses a CAPTCHA. What else does it need?',
    choices: [
      'Rate limits and a check that the person owns the account',
      'Treat a passed CAPTCHA as proof of identity',
      'Show the answers to recovery questions as hints'
    ],
    lesson: 'A CAPTCHA can slow down automated requests. Confirm that the person owns the account through a separate verification step.'
  },
  sessions: {
    title: 'The Session Secret',
    intro: 'Review how an application remembers that someone is signed in.',
    prompt: 'Sort the session settings.',
    labels: ['Improves security', 'Creates risk'],
    choices: [
      'Generate a random session identifier', 'Put the session identifier in a link people can forward',
      'End the session when the person signs out', 'Keep the session active indefinitely'
    ],
    lesson: 'A session identifier represents an existing sign-in. Protect it, set an expiry, and revoke it when the user signs out.'
  },
  'open-redirect': {
    title: 'Where Does This Link Go?',
    intro: 'Check how a portal sends users to another site.',
    prompt: 'How can the portal allow only trusted destinations?',
    label: 'A button on the portal sends the user to another page',
    choices: ['Accept any destination', 'Choose a destination from a list of approved addresses', 'Shorten the visible button label'],
    outcomes: [
      'The familiar portal can send someone to an untrusted page.',
      'The app allows redirects only to approved addresses.',
      'The destination still isn’t checked.'
    ],
    lesson: 'An open redirect lets a trusted address send someone to an untrusted site. The application can restrict where redirects are allowed to go.'
  },
  headers: {
    title: 'Signals to the Browser',
    intro: 'Choose rules that help protect a web page.',
    prompt: 'Which purpose does each measure serve?',
    labels: ['Protects the page', 'Checks authority'],
    choices: [
      'Restrict which sites can embed the page', 'Verify ticket access on the server',
      'Limit which sources the page can load from', 'Allow only the document owner to edit it'
    ],
    lesson: 'Security headers tell the browser how to handle pages and resources. The server checks separately which data and actions the user is authorized to access.'
  },
  sharing: {
    title: 'Share With the Right People',
    intro: 'Set access permissions for a file with work data.',
    prompt: 'Two coworkers need to read a spreadsheet with personal data. How should you share it?',
    choices: [
      'Give those coworkers individual access through an approved service',
      'Let anyone with the link edit the file',
      'Send it to your personal email for convenience'
    ],
    lesson: 'Even a long link can be forwarded. Give access to the people who need it and use an approved service.'
  },
  usb: {
    title: 'A USB Drive on the Ground',
    intro: 'Choose what to do with an unknown device.',
    prompt: 'You find a USB drive marked “Payroll” in the parking lot. What should you do?',
    choices: [
      'Open it on a work computer to find its owner',
      'Hand it in according to your workplace procedure',
      'Connect it to a personal laptop and look only at the filenames'
    ],
    lesson: 'An unknown device can behave differently from an ordinary drive. Hand it over to the people responsible for handling found devices.'
  },
  incident: {
    title: 'First Minutes of an Incident',
    intro: 'Put the steps in order after entering a password on a fake site.',
    prompt: 'Build a response plan after the mistake.',
    choices: [
      'Follow the security team’s instructions to protect the account',
      'Stop interacting with the suspicious page',
      'Tell the security team what happened and when'
    ],
    lesson: 'Reporting quickly helps limit the impact. Say what information you entered. Preserve the original details as directed and follow your organization’s incident procedure.'
  },
  macros: {
    title: 'A Document With Macros',
    intro: 'Spot signs of trouble in a work email attachment.',
    prompt: 'What should make you pause?',
    message: {
      from: 'Warehouse <shipping@dispatch.example>',
      subject: 'Urgent report',
      body: 'Enable macros to see the spreadsheet. There’s no need to check with anyone who sent it.',
      attachment: 'Report with macros'
    },
    choices: [
      'An unexpected attachment with macros', 'A request to enable macros',
      'An attempt to discourage verification', 'It was sent to a work inbox'
    ],
    lesson: 'Macros run actions inside a document. Verify the sender and the need for the attachment independently, then follow your organization’s rules.'
  },
  wifi: {
    title: 'Unknown Wi-Fi',
    intro: 'Choose a way to connect while you’re travelling.',
    prompt: 'You see several similarly named open networks at the airport and need to send work data. Which should you use?',
    choices: [
      'The network with the strongest signal',
      'A connection approved by your organization, such as mobile data',
      'Any network named after the airport'
    ],
    lesson: 'Network names alone don’t confirm who runs them. Use connections approved for handling work data.'
  },
  api: {
    title: 'Too Much Data in the Response',
    intro: 'Keep responses limited to the information people actually need.',
    prompt: 'Which fields belong in a public product catalog?',
    labels: ['Public field', 'Private field'],
    choices: ['Product name', 'An active access token', 'Public price', 'An internal note about a customer'],
    lesson: 'An API passes information between applications. A screen may hide a field, but the recipient still receives it if the server includes it in the response.'
  },
  recovery: {
    title: 'Recovering After a Failure',
    intro: 'Get ready for file loss and test your recovery steps.',
    prompt: 'Put the backup and recovery test steps in order.',
    choices: [
      'Check that the recovered copy opens',
      'Make a backup in approved storage',
      'Restore a test file to a separate location'
    ],
    lesson: 'A backup is useful when it can be restored. Regular tests confirm that the recovery procedure works.'
  }
};

const englishGlossary = [
  ['Phishing', 'A scam designed to steal access, money, or information. It often starts with a message urging you to act quickly.', 'inbox'],
  ['Social engineering', 'Manipulating someone by taking advantage of trust, fear, or urgency.', 'voice'],
  ['Brute force', 'Repeated attempts to guess a password or sign-in code.', 'brute'],
  ['MFA · multi-factor authentication', 'Signing in with more than one kind of proof, such as a password and a confirmation on a trusted device.', 'mfa'],
  ['SQL injection', 'A flaw that lets user input affect an instruction to a database.', 'sql'],
  ['XSS · cross-site scripting', 'A flaw that lets untrusted input affect how a page behaves in a browser.', 'xss'],
  ['CSRF · cross-site request forgery', 'An unwanted action triggered in an application using a session the person already has open.', 'csrf'],
  ['Command injection', 'A flaw that lets external input affect a system command run by an application.', 'command'],
  ['Access control', 'Checking whether a person has permission to perform an action or see information.', 'idor'],
  ['Session', 'The state an application uses to remember that someone has signed in.', 'sessions'],
  ['API', 'Rules that applications use to share data or request operations from each other.', 'api'],
  ['Incident', 'An event that may affect data security or disrupt how a system works.', 'incident']
];

function translateMission(mission) {
  const { title, intro, prompt, lesson, choices, message, labels, label, outcomes } = englishMissionText[mission.id];
  const play = { ...mission.play, prompt };
  if (play.type === 'inspect') {
    play.message = message;
    play.clues = play.clues.map(([, correct], index) => [choices[index], correct]);
  } else if (play.type === 'sort' || play.type === 'order') {
    play.items = play.items.map(([, rank], index) => [choices[index], rank]);
    if (labels) play.labels = labels;
  } else {
    play.options = play.options.map(([, correct], index) => [choices[index], correct, outcomes?.[index]]);
    if (label) play.label = label;
  }
  return { ...mission, title, intro, lesson, play };
}

const courses = {
  en: {
    categories: Object.fromEntries(Object.entries(categories).map(([id, category]) =>
      [id, { ...category, name: englishCategoryNames[id] }])),
    missions: missions.map(translateMission),
    glossary: englishGlossary
  },
  ru: { categories, missions, glossary }
};
