export const privacySections = [
  {
    "title": "Overview",
    "body": "Memvey is a private, two-person journal. It exists so you and one paired partner can capture small moments — a photo, a short video, a voice note, a few words — throughout the day, and see each other's day unfold hour by hour. There is no public feed, no stranger discovery, no algorithmic timeline, and no advertising.\n\nWe collect information to operate the mobile app and its paired features, and do not sell personal data. The website’s first-party usage analytics are described below."
  },
  {
    "title": "Information we collect",
    "body": "Account information: your name, email address, and password (processed by Firebase Authentication — never visible to us in plain text).\n\nYour content: the photos, short videos, voice notes, text entries, and captions you create (\"Snaps\"), plus the messages, photos, videos, and voice notes you send in your shared chat with your paired partner (\"Messages\").\n\nYour to-dos: what you put on your to-do list, any dates and alarms you set, when each was added, whether your partner has seen it, and who finished what.\n\nPartner-pairing data: your unique invite code, and — once paired — your partner's user ID, the date you paired, and when a shared trial period started, if any.\n\nPresence & device data: when you last opened the app, your device's time-zone offset (so your partner's timeline lines up with your local time), and a device push-notification token.\n\nSubscription status: whether you're on the free tier, a paid plan, or a trial, and a subscription identifier from Apple/Google/RevenueCat used to verify entitlement. We never receive your card details — Apple or Google handles payment directly.\n\nBiometric authentication (optional): if you enable App Lock with Face ID, Touch ID, or your passcode, your device's OS handles it entirely. We never receive, transmit, or store biometric data.\n\nSupport emails: if you contact us, we keep that correspondence to help you and improve the app.\n\nFeedback (optional): if you send feedback, a bug report, or a feature request from Settings, we keep your message along with your app version and device type. It is not linked to your account, and we only receive your email address if you choose to let us reply.\n\nOptional location sharing: if you choose to enable it and grant your device's permission, Memvey shares your recent location with your paired partner. The app updates location only while open, not in the background. The location screen indicates when it was last updated and describes removal of location history older than 24 hours. Turn off sharing or revoke permission whenever you want."
  },
  {
    "title": "What we do NOT collect",
    "body": "No location metadata in photos — EXIF location is stripped before upload.\nNo advertising identifiers (IDFA / Android Advertising ID).\nNo contacts, calendar, or other apps' data.\nNo health, financial, or government-ID data.\nThe mobile app does not use analytics or crash-reporting SDKs. Website usage analytics are described separately below."
  },
  {
    "title": "How we use your information",
    "body": "Only to: create and secure your account; let you and your paired partner see each other's Snaps and Messages, and no one else's; keep your to-do list, share it with your paired partner, and remind you both when something on it is due; generate and validate invite codes; show accurate hourly timestamps across time zones; deliver push notifications about your partner's activity; process your subscription status; respond to support requests; and keep the service secure and reliable.\n\nWe never use your content or account data to train third-party AI models, build an advertising profile, or sell/rent it to data brokers."
  },
  {
    "title": "How your content is shared",
    "body": "Your Snaps, Messages, and to-dos are visible only to you and the single partner you are currently paired with. Private-mode content is visible only to you — never your partner, regardless of pairing status. There is no public feed, explore page, or search that surfaces anyone's content outside their pair. Our backend security rules enforce this at the database level, not just in the app's interface.\n\nYour to-do list is one list for the two of you, including to-dos you added before you paired and while in Private mode. Either of you can change or finish anything on it, but only the person who added a to-do can delete it.\n\nIf you unpair, your ex-partner immediately loses access to future content and to the to-dos you added, and you to theirs; previously shared content is only fully removed if either of you deletes your account."
  },
  {
    "title": "Third-party service providers",
    "body": "Google Firebase (Authentication, Cloud Firestore, Cloud Storage, Cloud Functions, Cloud Messaging) — account sign-in, database, media storage, backend logic, and push delivery.\n\nRevenueCat — subscription and entitlement management.\n\nApple App Store / Google Play Billing — payment processing (card details are held entirely by Apple/Google, never by us).\n\nWe use no advertising network, no analytics-for-advertising SDK, and no data broker. Website hosting and the configured analytics database provider (Vercel and Upstash Redis when hosted on Vercel) process limited website usage information on our behalf."
  },
  {
    "title": "Push notifications",
    "body": "If you allow notifications, your device receives a push token we store so we can notify you when your partner captures a Snap, reacts to one of yours, or sends a message. Disable notifications any time in your device settings; we remove the token when you sign out."
  },
  {
    "title": "Data retention",
    "body": "We keep your account and content for as long as your account is active. If you delete your account, your data is deleted as described below. We may retain minimal information where legally required to resolve disputes or enforce our agreements."
  },
  {
    "title": "Deleting your data",
    "body": "You can delete your account at any time from Settings → Delete Account. This removes your shared chat thread (for both of you) and unpairs you from your partner; permanently deletes every Snap you created, including its stored media; permanently deletes the to-dos you added and your profile document; and removes your authentication record.\n\nThis action is immediate and cannot be undone. Your partner's own Snaps, to-dos, and profile are unaffected beyond losing the pairing link and shared chat history."
  },
  {
    "title": "Data security",
    "body": "We protect your data with encryption in transit (TLS); backend security rules that scope every read and write to the content's owner and, where applicable, their linked partner only; password-based re-authentication before sensitive actions like account deletion; and no storage of raw payment card data on our systems. No method of transmission or storage is 100% secure, but every part of the system is designed to minimize what could ever be exposed."
  },
  {
    "title": "International data transfers",
    "body": "Our infrastructure (Google Firebase / Google Cloud) may process and store data in the United States or other countries where Google operates data centers, relying on appropriate safeguards as implemented by our providers."
  },
  {
    "title": "Your privacy rights",
    "body": "Wherever you live, email support@fyizan.com to request a copy of your data, request correction of inaccurate data, request deletion (or use in-app account deletion directly), withdraw consent for optional features, or ask questions. We respond within the time required by applicable law (generally within 30 days).\n\nCalifornia residents (CCPA/CPRA): you may know, delete, correct, and opt out of \"sale or sharing\" of your personal information — we do not sell or share personal information, and have not in the preceding 12 months, so no opt-out action is necessary.\n\nEEA/UK/Switzerland residents (GDPR/UK GDPR): you additionally have the right to restrict or object to processing, receive your data in a portable format, and lodge a complaint with your local data protection authority."
  },
  {
    "title": "Children's privacy",
    "body": "Memvey is not directed at children and is not intended for anyone under 13 (or the minimum age of digital consent in your country, which may be up to 16 in the EEA/UK). We do not knowingly collect information from children below the applicable minimum age; contact us if you believe this has happened."
  },
  {
    "title": "Tracking & advertising",
    "body": "Memvey does not track you across other companies' apps or websites, does not use advertising identifiers, and does not serve third-party ads — so the app does not require an App Tracking Transparency (ATT) prompt on iOS.\n\nThis marketing website uses first-party, cookieless usage analytics to understand how visitors discover and navigate Memvey. We record an ephemeral tab-session identifier, public page paths, timing and visibility, scroll depth, button and link actions, store clicks, referring domain, bounded campaign parameters, broad device/browser/OS categories and country when supplied by the host. We do not record raw IP addresses in analytics, persistent visitor identifiers, full referrer URLs, form values, search queries, typed text, journal contents, to-do contents, account identifiers or payment details. Analytics is separate from the mobile app and uses Google Firebase Authentication (temporary anonymous credentials kept in browser memory) and Cloud Firestore, with website-specific collections. Reports cover up to 90 days and 4,000 recent event documents per request; older events are pruned during authorized dashboard use, and may remain stored until cleanup. Firebase Authentication may retain anonymous account records, which are not used to identify returning visitors. You may stop future collection with Disable site analytics in the footer; we also respect supported Global Privacy Control and Do Not Track signals. The website stores only the opt-out preference in browser storage for this feature. Store links include non-personal campaign parameters; the app stores have their own privacy policies."
  },
  {
    "title": "Changes to this policy",
    "body": "We may update this policy as the app evolves. Material changes update the date above and, where appropriate, are announced in the app. Continued use after an update means you accept the revised policy."
  },
  {
    "title": "Contact",
    "body": "Questions about your privacy? Email support@fyizan.com and we will help."
  }
];
export const termsSections = [
  {
    "title": "Acceptance of terms",
    "body": "By creating an account or otherwise using Memvey, you agree to these Terms and the Privacy Policy above. If you do not agree, do not use the app."
  },
  {
    "title": "Eligibility",
    "body": "You must be at least 13 years old to use Memvey (or the minimum age of digital consent in your country, if higher). By using the app, you represent that you meet this requirement."
  },
  {
    "title": "Your account",
    "body": "You are responsible for providing accurate information when you sign up, keeping your password confidential, all activity under your account, and notifying us promptly at support@fyizan.com if you suspect unauthorized access."
  },
  {
    "title": "Description of the service",
    "body": "Memvey lets you capture Snaps tied to specific hours of your day, pair with one partner, and view each other's day. It includes a shared to-do list, an optional shared chat, a Private mode for entries only you can see, and optional premium features described below. We may add, change, or remove features at any time."
  },
  {
    "title": "Partner pairing & shared content",
    "body": "Pairing is initiated by sharing your unique invite code with one other person, who must not already be paired with someone else. Once paired, non-private Snaps and chat Messages are visible to both of you, and your to-do lists become one that either of you can change — by pairing, you consent to this sharing.\n\nYou may unpair at any time from Settings. Unpairing stops future sharing but does not retroactively delete content your partner already had access to, unless one of you deletes your account. You are solely responsible for confirming the identity and consent of the person you pair with."
  },
  {
    "title": "Subscriptions, trials & payments",
    "body": "Free tier: Memvey is free to use with limited access to certain features.\n\nHoneymoon trial: newly paired couples may be offered a 1-day full-feature trial. It requires no payment method, is not a paid subscription, only begins when you explicitly tap \"Start,\" ends automatically after 1 day, and can only be started once per pairing. Nothing is ever charged as a result of it.\n\nPremium plans: Yearly ($49.99/year, may include a free trial shown at purchase), Monthly ($8.99/month), and Lifetime ($99.99 one-time, non-renewing). Prices are set by the App Store/Play Store for your region and currency.\n\nAuto-renewal: Yearly and Monthly plans automatically renew unless canceled at least 24 hours before the current period ends. Your Apple ID or Google Play account is charged for renewal within 24 hours prior to the period's end, at the then-current price.\n\nManaging or canceling: subscriptions are billed and managed by Apple or Google, not by us directly. iOS: Settings → [your name] → Subscriptions. Android: Play Store → Profile → Payments & subscriptions.\n\nRefunds follow Apple/Google policy — we do not process them directly.\n\nShared (\"via partner\") premium: if one partner has an active paid subscription, both paired accounts get premium access for as long as the pairing and subscription remain active."
  },
  {
    "title": "Your content & license grant",
    "body": "You retain ownership of all content you create. By uploading a Snap or Message, you grant Memvey a limited, worldwide, non-exclusive license solely to store, process, and display it to you and your paired partner, for as long as necessary to provide the service. This license ends when the content or your account is deleted."
  },
  {
    "title": "Acceptable use",
    "body": "Use Memvey only for lawful, personal purposes. Do not: upload content that is illegal, obscene, harassing, defamatory, or violates someone else's rights; pair with someone without their knowledge or consent; attempt to access another user's account or data without authorization, or circumvent the app's security or entitlement systems; reverse-engineer or scrape the app; or use it in any way that violates applicable law. We may suspend or terminate accounts that violate these rules."
  },
  {
    "title": "Intellectual property",
    "body": "The Memvey name, logo, app design, and underlying software are owned by us and protected by intellectual property law. These Terms grant no right to use our branding beyond using the app as intended."
  },
  {
    "title": "Third-party services",
    "body": "The app relies on third-party infrastructure (see the Privacy Policy). We are not responsible for the availability, content, or practices of third-party services beyond our reasonable control."
  },
  {
    "title": "Termination",
    "body": "You may stop using Memvey or delete your account at any time. We may suspend or terminate your access if you violate these Terms, if required by law, or if we discontinue the service, with notice where practicable."
  },
  {
    "title": "Availability & disclaimer of warranties",
    "body": "Memvey is provided \"as is\" and \"as available,\" without warranties of any kind, express or implied. We do not warrant the app will be uninterrupted, error-free, or secure, and we are not liable for lost or corrupted content. Keep your own backups of anything important."
  },
  {
    "title": "Limitation of liability",
    "body": "To the maximum extent permitted by law, Memvey and Faizan Gillani are not liable for indirect, incidental, special, consequential, or punitive damages, or any loss of data, content, goodwill, or profits arising from your use of the app. Our total aggregate liability for any claim shall not exceed the greater of what you paid us in the prior 12 months or twenty U.S. dollars ($20). Some jurisdictions do not allow such limits, so some may not apply to you."
  },
  {
    "title": "Indemnification",
    "body": "You agree to indemnify and hold harmless Memvey and Faizan Gillani from claims, damages, losses, or expenses arising from your violation of these Terms, your content, or your misuse of the app."
  },
  {
    "title": "Governing law & dispute resolution",
    "body": "These Terms are intended to apply globally, interpreted consistently with general, internationally recognized contract and consumer-protection principles. Nothing here overrides any mandatory consumer-protection right you have under the law of your own country or state, which always takes precedence.\n\nBefore pursuing a formal claim, contact support@fyizan.com so we can try to resolve it informally. Unresolved disputes should be resolved in the courts or forum applicable to your place of residence, applying the consumer-protection law that would ordinarily apply to you, to the extent such rights cannot be waived."
  },
  {
    "title": "Apple App Store terms",
    "body": "If you downloaded Memvey from the Apple App Store: this agreement is between you and Memvey (Faizan Gillani) only, not Apple Inc., which is not responsible for the app or its content. Your license is non-transferable, for use only on an Apple-branded device you own or control, under the App Store's Usage Rules. Apple has no obligation to provide maintenance or support. If the app fails to conform to any warranty, you may notify Apple for a refund of the purchase price (if any); Apple has no further warranty obligation. Apple is not responsible for claims relating to the app, including product liability or legal compliance claims, or for investigating, defending, or settling third-party IP infringement claims about the app. You represent you are not located in a U.S.-embargoed country and are not on any U.S. prohibited/restricted party list. Apple and its subsidiaries are third-party beneficiaries of these Terms and may enforce them against you."
  },
  {
    "title": "Google Play terms",
    "body": "If you downloaded Memvey from Google Play, your use is also subject to the Google Play Terms of Service. In-app purchases made through Google Play are governed by Google Play's own payment terms in addition to the subscription terms above."
  },
  {
    "title": "Severability & entire agreement",
    "body": "If any provision of these Terms is found unenforceable, the remaining provisions stay in force. These Terms, together with the Privacy Policy, are the entire agreement between you and us about the app, superseding any prior agreements."
  },
  {
    "title": "Changes to these terms",
    "body": "We may update these Terms as the app evolves. Material changes update the date above and, where appropriate, are announced in the app. Continued use after an update means you accept the revised Terms."
  },
  {
    "title": "Contact",
    "body": "Questions about these Terms or the Privacy Policy? Email support@fyizan.com."
  }
];
