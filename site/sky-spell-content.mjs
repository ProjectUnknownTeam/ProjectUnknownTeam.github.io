// Sky Spell Duel public copy. Facts follow the game repository (local profile, AdMob + UMP,
// Unity IAP No Ads, EOS Connect device ID + Lobbies + P2P). Shared policy clauses are reused
// from the Waddle source so support, website, rights and security wording stays identical.
export function content({ operator, email, packageName, base }) {
  const mail = `<a href="mailto:${email}">${email}</a>`;
  const google = '<a href="https://policies.google.com/privacy">Google Privacy Policy</a>';
  const partners = '<a href="https://policies.google.com/technologies/partner-sites">Google’s partner data notice</a>';
  const googleKo = '<a href="https://policies.google.com/privacy?hl=ko">Google 개인정보처리방침</a>';
  const partnersKo = '<a href="https://policies.google.com/technologies/partner-sites?hl=ko">Google 파트너 데이터 이용 안내</a>';
  const unity = '<a href="https://unity.com/legal/game-player-and-app-user-privacy-policy">Unity Game Player and App User Privacy Policy</a>';
  const iap = '<a href="https://docs.unity.com/en-us/iap/privacy-and-consent/overview">Unity IAP privacy information</a>';
  const eos = '<a href="https://onlineservices.epicgames.com/services/terms/trust-statement?lang=en-US">Epic Online Services’ data handling statement</a>';
  const epic = '<a href="https://www.epicgames.com/site/en-US/privacypolicy">Epic’s privacy policy</a>';
  const eosKo = '<a href="https://onlineservices.epicgames.com/services/terms/trust-statement?lang=en-US">Epic Online Services의 정보 처리 안내</a>';
  const epicKo = '<a href="https://www.epicgames.com/site/ko/privacypolicy">Epic 개인정보처리방침</a>';
  const apple = '<a href="https://www.apple.com/legal/privacy/">Apple</a>';
  const github = '<a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub</a>';
  const shared = (lang, id) => base[lang].privacy.sections.find(section => section[0] === id);
  const name = 'Sky Spell Duel';

  return {
    en: {
      home: {
        title: 'Sky Spell Duel — Broomstick Spell Duel Game | ProjectUnknown',
        description: 'Fly beside rival mages and duel above the clouds in Sky Spell Duel. Tilt to aim, hold to charge a spell and release to cast. Official game information and player support.',
        eyebrow: 'A spell duel above the clouds',
        headline: 'Tilt to aim.<br>Release the <em>spell.</em>',
        intro: 'Fly beside rival mages on your broomstick. Hold to shape a spell, read their flight and let it go at the right moment.',
        discover: 'Meet Sky Spell Duel', help: 'Player support', availability: 'Available for iPhone and Android.',
        artAlt: 'Sky Spell Duel mage in a pointed hat raising a glowing wand', sticker: '',
        sectionLabel: 'Aim, charge, release',
        sectionTitle: 'Every spell<br>is your call.',
        sectionIntro: 'Your broomstick flies on its own. The wind, speed and your rival’s movement decide how hard each shot is.',
        features: [
          ['01', 'Tilt your device to aim.', 'Aim with your phone’s motion sensor. Hold the spell button for at least a second to complete the spell, keep holding to gather more power, and release to cast.'],
          ['02', 'Aim for the head.', 'Direct hits to the head deal more damage and briefly disrupt the rival’s aim. There is no shield: every hit counts.'],
          ['03', 'Build your spell book.', 'Cross six regions in the solo expedition. Win battles to collect spells and upgrades, then equip two active spells and one passive. Finish the expedition to open endless mode and chase your best score.'],
          ['04', 'Duel a friend.', 'Share a six-digit room code to face a friend in an online duel, with the same rules for both mages.']
        ],
        note: 'Landscape play · Motion-sensor aiming · 9 languages · Progress saved on your device',
        supportTitle: 'Need a hand mid-flight?', supportBody: 'Get help with aiming, progress, ads, purchases, online duels or privacy.', supportLink: 'Visit support',
        playStore: 'Get it on Google Play', appStore: 'Download on the App Store'
      },
      support: {
        ...base.en.support,
        title: 'Let’s get you back in the air.',
        description: 'Help with Sky Spell Duel aiming, saved progress, advertising, No Ads purchases, online duels and privacy.',
        questions: [
          ['How do I aim and cast?', 'Play in landscape on a device with a gyroscope; touch-drag aiming is not available. Hold your phone at a comfortable angle and tilt to move the aim. Hold the spell button for at least one second to complete the spell, keep holding to gather more power, then release to cast. You can recenter the aim and adjust sensitivity from the pause menu and Settings. Devices without a motion sensor are not supported.'],
          ['Where is my progress saved?', 'Expedition progress, collected and equipped spells, upgrades, knowledge, records and settings are saved on your device. There is no game account, cross-device sync or developer-operated cloud backup. Removing the app or clearing its storage may lose progress, and operating-system backups behave separately.'],
          ['When do ads appear?', 'An interstitial ad may appear when you start a battle, after at least three counted battles and three minutes since the previous full-screen ad. Ads never appear during a battle or right after you open the app. After a defeat in a solo battle, you can choose to watch a rewarded ad to continue at full health, once per expedition battle or once per endless flight. Whether an ad is available depends on connection, consent requirements and the ad provider.'],
          ['How can I remove ads or restore a purchase?', 'Tap No Ads on the home screen or in Settings. It is an optional one-time purchase that removes interstitial ads; owners can also use the defeat continue without watching an ad. The store shows the local price before you confirm. Restore with the same Apple or Google store account; purchases do not transfer between stores. For billing or refunds, contact the relevant store and do not email us card or bank details.'],
          ['How do online duels work?', 'Create a room to receive a six-digit code, or enter a friend’s code to join. Both players must be on the same game version. Online duels use Epic Online Services to connect the two devices; no Epic account sign-in, chat or voice chat is required. Solo progress, upgrades and passives are not brought into online duels.'],
          ['How do I change advertising privacy choices?', 'Where required by Google’s consent system, Settings → Game services shows a privacy-options button to revisit your choices. On iOS, tracking permission is managed in the system Settings app. Your device also offers advertising controls.'],
          ['How can I delete data or make a privacy request?', `Remove local progress by clearing the app’s storage, where available, or by removing the app. This cannot be undone without a usable backup. Store purchase records and records held by Google, Unity or Epic are separate and are not erased by removing the app. To request access, correction or deletion of support emails, or for help routing a request to a provider, contact ${mail} from the address you used.`]
        ]
      },
      privacy: {
        title: 'Privacy policy', eyebrow: 'Your information',
        description: 'How Sky Spell Duel handles local progress, Google AdMob advertising, usage analytics, the No Ads purchase, online duels and support requests.',
        intro: `This policy applies to Sky Spell Duel, operated by ${operator} (also styled Project Unknown), and its support pages. App identifier (Android package and iOS bundle): <span class="identifier">${packageName}</span>. Privacy contact: ${mail}.`,
        summaryTitle: 'The short version',
        summary: 'Your game progress is saved on your device. Ads and basic usage analytics, such as when a solo battle starts and ends, use Google; the optional No Ads purchase uses Unity IAP and the App Store or Google Play; optional online duels use Epic Online Services. Each service manages its own records. If you email us, we use your message to help you.',
        sections: [
          ['local-data', 'Game progress on your device', '<p>The game stores expedition progress, collected and equipped spells and passives, upgrades and evolutions, knowledge, stars and battle records, reward results, an in-progress battle that can be resumed, settings (language, sound, music, graphics quality, screen shake, handedness and aim sensitivity), the advertising counter and the time of the last full-screen ad, and the No Ads entitlement on your device. These records make the game work and remember your choices.</p><p>There is no game account, public leaderboard, chat or developer-operated gameplay server, and we do not upload your save. Basic battle information is sent separately as described in <a href="#analytics">Usage analytics</a>. Your device or operating system may include it in backups. Local records remain until removed or overwritten; clearing storage can permanently erase them.</p>'],
          ['device', 'Motion sensor and vibration', '<p>Aiming uses your device’s gyroscope and motion data. These readings are processed on your device while you play to move the aim; we do not record them in your save or send them to us. During an online duel, the resulting aim and casting actions are sent to the other player as described below. Vibration feedback is produced locally. The game does not use your camera, microphone, contacts or precise location.</p>'],
          ['advertising', 'Advertising and consent', `<p>Release versions of the mobile game use Google AdMob for interstitial ads and optional rewarded ads, and Google’s User Messaging Platform (UMP) for applicable consent choices. Depending on platform and choices, Google’s SDKs may process IP-derived approximate location, device or advertising identifiers, app and ad interactions, and diagnostic or performance data to provide and measure ads and prevent fraud.</p><p>The app refreshes consent information and requests ads only when UMP permits. Where required, you can revisit privacy options in Settings → Game services. On iOS, the app asks for App Tracking Transparency permission before using a tracking-authorised advertising identifier; if you decline, ads may still be shown without that identifier. Turning off personalised ads or tracking does not stop every form of ad-related processing.</p><p>Read the ${google} and ${partners} for Google’s purposes, controls, retention and data handling. Development and test builds do not initialise AdMob.</p>`],
          ['analytics', 'Usage analytics', `<p>From version 1.0.6, release versions use Google Analytics for Firebase. It processes when the app is first opened and used, when a solo battle starts and ends (mode, stage, win or loss, and length), device model, operating system, language and app version, approximate region such as country, and an identifier created for each installation. We use this to understand and improve the game and to measure how well our own advertising works.</p><p>From version 1.0.7, it also processes how far a new player gets in the first battle’s guide, when a solo battle is left unfinished (stage, time played, and the number of spells cast and hits), and when a full-screen ad opens and closes in the game (type of ad, mode, stage and whether it was shown).</p><p>We do not send your name, email address, friend room codes or online player identifiers to this service, and we have turned off its collection of the advertising identifier and its use for personalised ads. Data linked to an installation is kept for up to 14 months; combined statistics that do not identify an installation may be kept longer. Removing the app stops further collection. Development and test builds do not send analytics.</p><p>See the ${google} and ${partners} for how Google handles this information.</p>`],
          ['purchases', 'Store purchases and Unity IAP', `<p>The optional one-time No Ads purchase uses Unity In-App Purchasing (IAP) and Apple’s App Store or Google Play. The app processes product, transaction, receipt and entitlement information to fulfil or restore the purchase. The store handles payment details; we do not collect card or bank details on a developer server.</p><p>Unity IAP 5.4 documentation describes processing including installation identifiers, device, session and country information, and authentication identifiers where used, to operate and secure its purchase services. The exact processing depends on platform and enabled features. Sky Spell Duel does not add a Unity Analytics or Unity Authentication account flow or use Unity’s direct-to-consumer web checkout. See ${iap} and ${unity}.</p><p>Apple, Google and Unity manage their respective transaction or service records and retention. Removing the app or buying No Ads does not delete earlier provider records. Manage billing and refunds through the store.</p>`],
          ['online', 'Online duels', `<p>Online play is optional. When you choose to create or join a room or look for a random opponent, Epic Online Services (EOS) creates or uses a pseudonymous device credential (created with your device model name) and a product user identifier. EOS processes these identifiers, IP addresses and connection information, and lobby information: the six-digit room code, game version and rule set, room state and creation time, a region preference, your ready status and the two spells you bring to the duel.</p><p>During a duel, the two devices exchange gameplay messages such as aim direction, casting and release timing, health, hits and the result. Depending on the network, devices may connect directly, which lets each device see the other’s IP address, or through an EOS relay. No Epic account sign-in, nickname, contacts, chat or voice chat is used, and your solo save is not uploaded.</p><p>Epic manages EOS records and retention under its own terms; closing a room or removing the app does not erase them. You can play the solo expedition without using online features. See ${eos} and ${epic}.</p>`],
          shared('en', 'support-data'),
          shared('en', 'website'),
          ['retention', 'Retention and deletion', `${shared('en', 'retention')[2].split('</p>')[0]}</p><p>Local game data can be removed through your device’s app-storage controls, where available, or by removing the app. This does not necessarily remove operating-system backups, which you manage with your backup provider.</p><p>Google, Unity, Epic, Apple and the stores control retention of the records their services process; we cannot erase those records directly from your phone, and there is no game account to delete. Use their linked policies and privacy controls, or contact us for help identifying the appropriate route.</p>`],
          ['sharing', 'Recipients and international processing', `<p>Providers include Google for ads, usage analytics, consent, store purchases and support email; Apple for store purchases; Unity for IAP; Epic for optional online duels; and GitHub for hosting this website. In an online duel, the other player’s device receives the gameplay information described above. We do not publish support emails or sell local saves. Information may also be disclosed when legally required or necessary for security or a legal claim.</p><p>Providers may process information in the United States and other countries where they operate. Their policies describe applicable transfers and safeguards: ${google}, ${apple}, ${unity}, ${epic}, ${github}.</p>`],
          shared('en', 'rights'),
          ['age', 'Children and young players', `<p>${name} is intended for ages 13 and older and is not directed to children under 13. This is the intended audience, not an age-verification feature or a store content rating. Younger players may need permission from a parent or guardian under local law.</p><p>If you believe a child has sent us personal information in a support request, contact us so we can review and, where appropriate, delete it. Regional age-of-consent requirements and protections for minors still apply.</p>`],
          shared('en', 'security'),
          shared('en', 'changes')
        ]
      }
    },
    ko: {
      home: {
        title: 'Sky Spell Duel — 빗자루 마법 결투 게임 | ProjectUnknown',
        description: '빗자루를 타고 나란히 나는 마법사들과 구름 위에서 결투하는 Sky Spell Duel. 휴대폰을 기울여 조준하고 마력을 모아 주문을 날리세요. 게임 소개와 공식 고객지원을 확인하세요.',
        eyebrow: '구름 위에서 펼치는 마법 결투',
        headline: '기울여 조준하고,<br>놓는 순간 <em>마법.</em>',
        intro: '빗자루를 타고 라이벌 마법사와 나란히 날아요. 주문을 완성하고, 상대의 비행을 읽고, 알맞은 순간에 손을 떼세요.',
        discover: '어떤 게임인가요?', help: '고객지원', availability: 'iPhone과 Android에서 만날 수 있어요.',
        artAlt: '뾰족한 모자를 쓰고 빛나는 지팡이를 든 Sky Spell Duel 마법사', sticker: '',
        sectionLabel: '조준하고, 모으고, 날리고',
        sectionTitle: '모든 주문은<br>나의 선택.',
        sectionIntro: '빗자루는 스스로 날아가요. 바람과 속도, 상대의 움직임이 한 발 한 발을 어렵고 짜릿하게 만들어요.',
        features: [
          ['01', '휴대폰을 기울여 조준해요.', '움직임 센서로 조준해요. 주문 버튼을 1초 이상 눌러 주문을 완성하고, 더 누르고 있으면 마력이 모여요. 손을 떼는 순간 마법이 날아가요.'],
          ['02', '머리를 노려요.', '머리에 맞히면 더 큰 피해를 주고 상대의 조준을 잠시 흐트러뜨려요. 보호막은 없어요. 한 발 한 발이 중요해요.'],
          ['03', '나만의 주문서를 만들어요.', '싱글 원정에서 여섯 지역을 지나며 전투에서 이기고 주문과 개조를 모아요. 공격 주문 두 개와 패시브 하나를 장착해 다음 전투를 준비해요. 원정을 끝내면 최고 점수에 도전하는 무한 모드가 열려요.'],
          ['04', '친구와 겨뤄요.', '숫자 여섯 자리 방 코드를 공유해 친구와 온라인으로 결투해요. 두 마법사에게 같은 규칙이 적용돼요.']
        ],
        note: '가로 화면 플레이 · 움직임 센서 조준 · 9개 언어 · 기기에 저장되는 기록',
        supportTitle: '비행 중 도움이 필요할 땐.', supportBody: '조준, 기록, 광고, 구매, 온라인 대전과 개인정보에 관한 도움말을 확인하세요.', supportLink: '고객지원 바로 가기',
        playStore: 'Google Play에서 다운로드', appStore: 'App Store에서 다운로드'
      },
      support: {
        ...base.ko.support,
        title: '다시 하늘로 날아올라요.',
        description: 'Sky Spell Duel의 조준, 기록, 광고, 광고 제거 구매, 온라인 대전과 개인정보에 관한 고객지원입니다.',
        questions: [
          ['어떻게 조준하고 주문을 쓰나요?', '자이로 센서가 있는 기기에서 가로 화면으로 플레이해요. 화면을 끌어서 조준하는 방식은 없어요. 편한 각도로 휴대폰을 잡고 기울여 조준해요. 주문 버튼을 1초 이상 누르면 주문이 완성되고, 더 누르고 있으면 마력이 모이며, 손을 떼면 발사돼요. 일시정지 메뉴와 설정에서 조준 중앙 재설정과 감도 조절을 할 수 있어요. 움직임 센서가 없는 기기는 지원하지 않아요.'],
          ['기록은 어디에 저장되나요?', '원정 진행, 수집·장착한 주문, 개조, 지식, 기록과 설정은 기기에 저장돼요. 게임 계정, 기기 간 동기화, 운영자가 제공하는 클라우드 백업은 없어요. 앱을 삭제하거나 저장공간을 지우면 기록을 잃을 수 있고, OS 백업의 동작은 별도예요.'],
          ['광고는 언제 나오나요?', '전투를 시작할 때, 집계된 전투가 세 번 이상 쌓이고 이전 전면 광고 후 3분이 지났다면 전면 광고가 나올 수 있어요. 전투 도중이나 앱을 켜자마자 광고가 나오지는 않아요. 싱글 전투에서 패배하면 보상형 광고를 보고 체력을 가득 채워 이어갈 수 있어요. 원정은 전투마다 한 번, 무한 모드는 비행마다 한 번이에요. 광고 표시 여부는 네트워크, 동의 요건과 광고 제공 상태에 따라 달라져요.'],
          ['광고 제거를 구매하거나 복원하려면 어떻게 하나요?', '홈 화면이나 설정의 광고 제거 버튼에서 선택형 일회성 상품인 광고 제거를 구매할 수 있어요. 전면 광고가 제거되고, 패배 후 이어하기도 광고 없이 이용할 수 있어요. 결제 확정 전에 스토어의 현지 가격이 표시돼요. 구매한 Apple 또는 Google 스토어 계정으로 복원해 주세요. 서로 다른 스토어로 구매가 이전되지는 않아요. 결제·환불은 해당 스토어에서 관리하며 카드나 계좌 정보는 이메일로 보내지 마세요.'],
          ['온라인 대전은 어떻게 하나요?', '방을 만들면 숫자 여섯 자리 코드를 받고, 친구의 코드를 입력하면 참가할 수 있어요. 두 사람 모두 같은 게임 버전이어야 해요. 온라인 대전은 두 기기를 연결하기 위해 Epic Online Services를 사용하며 Epic 계정 로그인, 채팅, 음성 채팅은 필요하지 않아요. 싱글 원정의 성장과 패시브는 온라인 대전에 반영되지 않아요.'],
          ['광고 개인정보 선택을 바꾸려면 어떻게 하나요?', 'Google 동의 시스템에서 필요한 경우 설정 → 게임 서비스에 개인정보 선택 버튼이 표시돼요. iOS 추적 권한은 기기의 설정 앱에서 관리해요. 기기 자체의 광고 설정도 이용할 수 있어요.'],
          ['데이터를 삭제하거나 개인정보 관련 요청을 하려면요?', `기기의 앱 저장공간 설정에서 데이터를 지우거나 앱을 삭제해 로컬 기록을 제거할 수 있어요. 사용 가능한 백업이 없으면 되돌릴 수 없어요. 스토어 구매 기록과 Google·Unity·Epic이 보관하는 기록은 별도이며 앱 삭제로 함께 지워지지 않아요. 문의 이메일의 열람·정정·삭제나 제공자에게 요청하는 방법에 대한 도움은 문의했던 주소에서 ${mail}로 요청해 주세요.`]
        ]
      },
      privacy: {
        title: '개인정보처리방침', eyebrow: '개인정보 안내',
        description: 'Sky Spell Duel의 기기 내 게임 기록, Google AdMob 광고, 이용 분석, 광고 제거 구매, 온라인 대전과 고객지원 정보 처리 안내입니다.',
        intro: `이 방침은 ${operator}(Project Unknown으로도 표기)가 운영하는 Sky Spell Duel과 지원 페이지에 적용됩니다. 앱 식별자(Android 패키지명·iOS 번들 ID)는 <span class="identifier">${packageName}</span>이며 개인정보 문의처는 ${mail}입니다.`,
        summaryTitle: '먼저 간단히 알려드려요',
        summary: '게임 기록은 기기에 저장됩니다. 광고와 기본적인 이용 분석(싱글 전투의 시작과 끝 등)은 Google, 선택형 광고 제거 구매는 Unity IAP와 App Store 또는 Google Play, 선택형 온라인 대전은 Epic Online Services를 이용하며 각 서비스가 해당 기록을 관리합니다. 이메일로 보내주신 정보는 문의를 해결하는 데 사용합니다.',
        sections: [
          ['local-data', '기기에 저장하는 게임 정보', '<p>게임은 원정 진행, 수집·장착한 주문과 패시브, 개조·진화, 지식, 별과 전투 기록, 보상 결과, 이어서 할 수 있는 진행 중 전투, 설정(언어, 소리, 배경음악, 그래픽 품질, 화면 흔들림, 주로 쓰는 손, 조준 감도), 광고 차례와 마지막 전면 광고 시각, 광고 제거 권한을 기기에 저장합니다. 게임을 작동시키고 이용자의 진행 상황과 선택을 기억하기 위해 사용하는 정보입니다.</p><p>게임 계정, 공개 순위표, 채팅 및 운영자 자체 게임 서버는 없으며 저장 기록을 업로드하지 않습니다. 기본적인 전투 정보는 <a href="#analytics">이용 분석</a>에 적은 대로 따로 전송됩니다. 기기나 운영체제의 백업에는 포함될 수 있습니다. 기록은 삭제되거나 덮어쓰기 전까지 기기에 남으며 저장공간을 지우면 영구적으로 사라질 수 있습니다.</p>'],
          ['device', '움직임 센서와 진동', '<p>조준에는 기기의 자이로 센서와 움직임 정보를 사용합니다. 이 값은 플레이 중 조준을 움직이기 위해 기기 안에서만 처리하며 저장 기록에 남기거나 운영자에게 보내지 않습니다. 온라인 대전 중에는 그 결과로 정해진 조준과 시전 동작이 아래 설명처럼 상대에게 전달됩니다. 진동은 기기에서 직접 만듭니다. 카메라, 마이크, 연락처나 정밀 위치는 사용하지 않습니다.</p>'],
          ['advertising', '광고와 동의', `<p>모바일 정식 배포 버전은 전면 광고와 선택형 보상 광고를 위한 Google AdMob, 동의 관리를 위한 Google UMP를 사용합니다. 플랫폼과 적용되는 선택에 따라 Google SDK가 IP 기반 대략적 위치, 기기·광고 식별자, 앱·광고 상호작용, 진단·성능 정보를 광고 제공·측정과 부정 이용 방지 등을 위해 처리할 수 있습니다.</p><p>앱은 동의 정보를 갱신하고 UMP가 허용한 경우에만 광고를 요청합니다. 필요한 경우 설정 → 게임 서비스의 개인정보 선택에서 내용을 다시 확인할 수 있습니다. iOS에서는 추적이 허용된 광고 식별자를 사용하기 전에 앱 추적 투명성(ATT) 권한을 요청하며, 거부해도 해당 식별자 없이 광고가 표시될 수 있습니다. 맞춤 광고나 추적을 거부해도 광고와 관련된 모든 정보 처리가 중단되는 것은 아닙니다.</p><p>Google의 처리 목적, 선택 기능, 보관과 처리 방식은 ${googleKo} 및 ${partnersKo}에서 확인할 수 있습니다. 개발·테스트 빌드는 AdMob을 초기화하지 않습니다.</p>`],
          ['analytics', '이용 분석', `<p>1.0.6 버전부터 정식 배포 버전은 Google Analytics for Firebase를 사용합니다. 앱을 처음 열고 이용한 시각, 싱글 전투의 시작과 끝(모드, 단계, 승패, 걸린 시간), 기기 모델, 운영체제, 언어, 앱 버전, 국가 등 대략적인 지역, 앱 설치마다 만들어지는 식별자를 처리합니다. 게임이 어떻게 쓰이는지 알고 개선하며, 우리가 낸 광고의 효과를 재는 데 사용합니다.</p><p>1.0.7 버전부터는 첫 전투 안내를 어디까지 진행했는지, 싱글 전투를 끝내지 않고 나간 시점(단계, 진행한 시간, 발사하고 맞힌 주문 수), 게임 안에서 전체 화면 광고가 열리고 닫힌 시점(광고 종류, 모드, 단계, 표시 여부)도 처리합니다.</p><p>이름, 이메일 주소, 친구 대결 방 코드, 온라인 이용자 식별자는 이 서비스에 보내지 않으며, 광고 식별자 수집과 맞춤 광고 활용은 꺼 두었습니다. 설치 식별자와 연결된 정보는 최대 14개월 보관하며, 설치를 구분할 수 없는 합계 통계는 더 오래 남을 수 있습니다. 앱을 삭제하면 더 이상 수집하지 않습니다. 개발·테스트 빌드는 이용 기록을 보내지 않습니다.</p><p>Google이 정보를 처리하는 방식은 ${googleKo} 및 ${partnersKo}에서 확인할 수 있습니다.</p>`],
          ['purchases', '스토어 구매와 Unity IAP', `<p>선택형 일회성 광고 제거 구매는 Unity In-App Purchasing(IAP)과 Apple App Store 또는 Google Play를 이용합니다. 앱은 구매 제공·복원을 위해 상품·거래·영수증·구매 권한 정보를 처리합니다. 결제 수단 정보는 스토어가 처리하며 운영자 서버에서 카드나 은행 정보를 수집하지 않습니다.</p><p>Unity IAP 5.4 문서는 구매 서비스 운영·보안을 위해 설치 식별자, 기기·세션·국가 정보 및 사용되는 경우 인증 식별자 등을 처리한다고 안내합니다. 실제 처리는 플랫폼과 활성화된 기능에 따라 달라집니다. Sky Spell Duel은 Unity Analytics나 Unity Authentication 계정 흐름을 추가하거나 Unity의 웹 직접 결제를 사용하지 않습니다. ${iap}와 ${unity}를 참고해 주세요.</p><p>Apple, Google, Unity는 각각의 거래·서비스 기록과 보관 기간을 관리합니다. 앱을 삭제하거나 광고 제거를 구매해도 과거 제공자 기록이 지워지지는 않습니다. 결제·환불은 스토어에서 관리해 주세요.</p>`],
          ['online', '온라인 대전', `<p>온라인 플레이는 선택 사항입니다. 방 만들기·참여 또는 랜덤 상대 찾기를 선택하면 Epic Online Services(EOS)가 가명 기기 인증 정보(만들 때 기기 모델명을 함께 사용)와 제품 사용자 식별자를 만들거나 사용합니다. EOS는 이 식별자, IP 주소와 연결 정보, 그리고 로비 정보(숫자 여섯 자리 방 코드, 게임 버전과 규칙, 방 상태와 생성 시각, 지역 선호, 준비 상태, 대전에 가져가는 주문 두 개)를 처리합니다.</p><p>대전 중에는 두 기기가 조준 방향, 시전·발사 시점, 체력, 명중과 결과 같은 게임 메시지를 주고받습니다. 네트워크에 따라 기기끼리 직접 연결될 수 있으며 이 경우 서로의 IP 주소를 알 수 있고, 그렇지 않으면 EOS 릴레이를 거쳐 연결됩니다. Epic 계정 로그인, 닉네임, 연락처, 채팅이나 음성 채팅은 사용하지 않으며 싱글 저장 기록은 업로드하지 않습니다.</p><p>EOS 기록과 보관은 Epic이 자체 약관에 따라 관리하며, 방을 닫거나 앱을 삭제해도 함께 지워지지는 않습니다. 온라인 기능을 쓰지 않고도 싱글 원정을 즐길 수 있습니다. ${eosKo}와 ${epicKo}를 참고해 주세요.</p>`],
          shared('ko', 'support-data'),
          shared('ko', 'website'),
          ['retention', '보관 및 삭제', `${shared('ko', 'retention')[2].split('</p>')[0]}</p><p>기기 내 게임 정보는 기기에서 제공하는 앱 저장공간 설정이나 앱 제거를 통해 삭제할 수 있습니다. OS 백업까지 함께 삭제된다는 의미는 아니며 백업 제공자의 설정에서 별도로 관리해야 합니다.</p><p>Google, Unity, Epic, Apple과 스토어가 처리한 기록의 보관은 각 제공자가 관리합니다. 운영자가 이용자의 기기에서 해당 기록을 직접 지울 수는 없으며 삭제할 게임 계정도 없습니다. 각 제공자의 정책과 개인정보 제어 기능을 이용하거나 적절한 요청 방법을 문의해 주세요.</p>`],
          ['sharing', '정보를 처리하는 서비스와 국외 처리', `<p>이용하는 제공자는 광고·이용 분석·동의·스토어 구매·지원 이메일을 위한 Google, 스토어 구매를 위한 Apple, IAP를 위한 Unity, 선택형 온라인 대전을 위한 Epic과 웹 호스팅을 위한 GitHub입니다. 온라인 대전에서는 상대 기기가 위에 설명한 게임 정보를 받습니다. 문의 이메일을 공개하거나 로컬 저장을 판매하지 않으며 법령상 의무, 보안이나 법적 분쟁 대응에 필요한 경우 정보가 제공될 수 있습니다.</p><p>제공자는 미국 등 사업을 운영하는 국가에서 정보를 처리할 수 있습니다. 이전 및 보호조치에 관한 내용은 ${googleKo}, ${apple}, ${unity}, ${epicKo}, ${github}의 안내를 참고해 주세요.</p>`],
          shared('ko', 'rights'),
          ['age', '아동과 청소년', `<p>${name}은 13세 이상을 대상으로 하며 13세 미만 아동을 대상으로 하지 않습니다. 이는 의도한 이용 연령으로, 실제 연령 확인 기능이나 스토어 콘텐츠 등급을 의미하지 않습니다. 지역 법률에 따라 청소년 이용자에게 부모 또는 법정대리인의 동의가 필요할 수 있습니다.</p><p>아동이 문의를 통해 개인정보를 보냈다고 생각되면 연락해 주세요. 확인 후 필요한 경우 삭제합니다. 지역별 개인정보 동의 연령과 미성년자 보호 요건은 별도로 적용됩니다.</p>`],
          shared('ko', 'security'),
          shared('ko', 'changes')
        ]
      }
    }
  };
}
