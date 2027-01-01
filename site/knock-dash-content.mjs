// Knock Dash (Korean title 똑똑튀) public copy. Facts follow the game repository: Unity Gaming
// Services anonymous sign-in + Leaderboards for "Today's Knock Dash"; local saves; on-device
// notifications; Unity Engine Diagnostics on. Analytics, ads and purchases are described as
// "versions that include them" so do not state here that the game lacks them.
// Shared support/website/rights/security/changes clauses are reused from the Waddle source.
export function content({ operator, email, packageName, base }) {
  const mail = `<a href="mailto:${email}">${email}</a>`;
  const google = '<a href="https://policies.google.com/privacy">Google Privacy Policy</a>';
  const googleKo = '<a href="https://policies.google.com/privacy?hl=ko">Google 개인정보처리방침</a>';
  const unityPrivacy = '<a href="https://unity.com/legal/privacy-policy">Unity Privacy Policy</a>';
  const unityPlayer = '<a href="https://unity.com/legal/game-player-and-app-user-privacy-policy">Unity Game Player and App User Privacy Policy</a>';
  const unityPrivacyKo = '<a href="https://unity.com/legal/privacy-policy">Unity 개인정보처리방침</a>';
  const unityPlayerKo = '<a href="https://unity.com/legal/game-player-and-app-user-privacy-policy">Unity 게임 플레이어·앱 이용자 개인정보 안내</a>';
  const apple = '<a href="https://www.apple.com/legal/privacy/">Apple</a>';
  const github = '<a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub</a>';
  const shared = (lang, id) => base[lang].privacy.sections.find(section => section[0] === id);
  const name = 'Knock Dash';

  return {
    en: {
      home: {
        title: 'Knock Dash — Knock-to-the-Beat Rhythm Game | ProjectUnknown',
        description: 'Headphones on, it’s past midnight: knock on apartment doors to the beat and dash before anyone catches you. A one-button rhythm game with a new shared building every day.',
        eyebrow: 'A one-button rhythm game',
        headline: 'Knock to the beat.<br>Then <em>dash.</em>',
        intro: 'A kid with headphones sneaks through a corridor apartment in the middle of the night, drumming on every door to the music — and running before anyone opens up.',
        discover: 'Meet Knock Dash', help: 'Player support', availability: 'Getting ready for iPhone and Android.',
        artAlt: 'Knock Dash hero in a pink tracksuit, green headphones and slippers, cheering with both arms up among music notes', sticker: '',
        sectionLabel: 'Knock, dash, repeat',
        sectionTitle: 'Every door<br>is a drum.',
        sectionIntro: 'Steel doors kick, wooden doors clap, brass knockers ring like a hi-hat. Hit them on the beat and you are the one playing the drums.',
        features: [
          ['01', 'One button. Every beat.', 'Tap anywhere to knock as your fist lands on the middle of a door. Miss a door or bang on a wall and the security guard gets a step closer. Knock too early and the neighbor grabs you on the spot.'],
          ['02', 'Climb to the rooftop.', 'One run is one full song, floor by floor up to the rooftop. Watch out for doors that are already open and shutters you have to hold down.'],
          ['03', 'Today’s Knock Dash.', 'Everyone gets the same building and song each day. Try as often as you like; your best run of the day goes on the ranking.'],
          ['04', 'Keep the streak going.', 'Play Today’s Knock Dash on consecutive days to build a streak, and share a result card of the floors you lit up.']
        ],
        note: 'Portrait play · One-button controls · Korean, English, Japanese, Traditional Chinese',
        supportTitle: 'Off the beat?', supportBody: 'Get help with timing, Today’s Knock Dash, rankings, notifications or privacy.', supportLink: 'Visit support',
        playStore: 'Get it on Google Play', appStore: 'Download on the App Store'
      },
      support: {
        ...base.en.support,
        title: 'Let’s get you back on the beat.',
        description: 'Help with Knock Dash timing, Today’s Knock Dash, rankings, your ranking name, notifications, saved records and privacy.',
        questions: [
          ['How do I play?', 'Tap anywhere on the screen to knock when the hero’s fist reaches the middle of a door. On-beat knocks score the most. Missing a door or banging on an empty wall brings the security guard a step closer; three steps and the run is over. Knocking a little too early, or on a door that is already open, gets you caught by the neighbor right away. Shutters ask you to hold until the end of the beat.'],
          ['My taps feel early or late. What can I do?', 'Open Settings from the gear button on the title screen and adjust Timing offset. After a run, the result screen can also apply your average timing for you. Wireless headphones usually add a delay, so recheck the offset when you switch audio devices.'],
          ['What is Today’s Knock Dash?', 'Each day (midnight to midnight in your device’s time zone) everyone gets the same song and door layout. You can try as many times as you like; your best score of the day counts. In Free Play you can pick any of the 12 songs to practice.'],
          ['Why can’t I see the ranking?', 'Rankings need an internet connection. If the game cannot reach the ranking service, the ranking area and button are hidden and your result is shown without ranks. A run that ends after midnight is not added to the new day’s ranking.'],
          ['How do I change my ranking name?', 'You start with an automatically generated name. Open the ranking window and choose to change it, then type a name of 2–8 letters or numbers without spaces, or pick a random one. Other players can see this name, so please don’t use your real name or contact details. If you are offline, the name is uploaded the next time you connect.'],
          ['When do I get notifications?', 'With alerts on, we tell you when someone passes your score in Today’s Knock Dash and your rank drops. You get at most two a day, and none between 11 p.m. and 8 a.m. After one alert, you won’t get another until you play Today’s Knock Dash again. You can turn alerts on or off in the game’s Settings. If they are on but nothing arrives, check your device’s notification settings. Versions up to 1.2.1 instead use morning and night reminders scheduled on your device.'],
          ['Where are my records saved?', 'Best records, today’s attempts, your streak and settings are saved on your device. There is no cross-device sync or cloud save. Only your Today’s Knock Dash scores and ranking name are stored on the ranking service. Removing the app or clearing its storage resets local records.'],
          ['How can I delete data or make a privacy request?', `Remove local data by clearing the app’s storage, where available, or by removing the app. Ranking entries and your anonymous player ID are kept by the ranking service and are not erased by removing the app; to have them deleted, email ${mail} with your ranking name and roughly when you last played.`]
        ]
      },
      privacy: {
        title: 'Privacy policy', eyebrow: 'Your information',
        description: 'How Knock Dash handles local records, anonymous sign-in and the Today’s Knock Dash ranking, notifications, crash diagnostics, support requests, and analytics, ads and purchases in versions that include them.',
        intro: `This policy applies to Knock Dash (똑똑튀 in Korean), operated by ${operator} (also styled Project Unknown), and its support pages. App identifier (Android package and iOS bundle): <span class="identifier">${packageName}</span>. Privacy contact: ${mail}.`,
        summaryTitle: 'The short version',
        summary: 'Knock Dash has no sign-up. Your records and settings are saved on your device. For the Today’s Knock Dash ranking, Unity Gaming Services stores an anonymous player ID, your ranking name and your daily scores. The Unity engine may send crash and device diagnostics to Unity. If you email us, we use your message to help you. In versions with usage analytics, ads or in-app purchases, providers such as Google and Apple process the information those features need. If you turn on rank alerts, Unity and Google process the information needed to send them.',
        sections: [
          ['local-data', 'Game records on your device', '<p>The game stores your best floor and score, today’s best result and number of attempts, your daily streak, recently played songs, tutorial progress, your ranking name, and settings (timing offset, language, vibration, screen shake and notifications) on your device. These records make the game work and remember your choices.</p><p>Of these records, your ranking name and Today’s Knock Dash scores are stored on a server as described below. Versions with usage analytics also send the play activity listed in <a href="#optional-features">section 4</a>. If you turn on rank alerts, the information listed in <a href="#device">section 5</a> is also stored on a server. Other records are not uploaded. Your device or operating system may include these local records in backups. Local records remain until removed or overwritten; clearing storage can permanently erase them.</p>'],
          ['ranking', 'Today’s Knock Dash ranking', `<p>To show daily rankings, the game uses Unity Gaming Services (Authentication, Leaderboards, Cloud Code and Cloud Save), provided by Unity Technologies. When the game first connects, Unity Authentication signs you in anonymously and creates a random player ID; a session token is kept on your device so the same ID is used next time. No email, phone number, password or platform account is needed, and we do not link the ID to your identity.</p><p>When you finish a Today’s Knock Dash run that beats your stored daily score, the game sends the score with metadata: the floor reached, the date and the game-rule version. Your ranking name (generated automatically or chosen by you) is stored with your player ID. Other players can see ranking names, floors and scores. The ranking service stores a short number after each name to tell identical names apart; the game does not show it. To keep rankings fair, the game does not submit scores that exceed the maximum possible for the floor reached.</p><p>In versions with rank alerts, our server works out your rank when your Today’s Knock Dash score improves, and stores the last score and rank it handled with your player ID.</p><p>Unity also processes connection information such as IP address and device or SDK details to provide and secure the service. See the ${unityPrivacy} and ${unityPlayer}.</p>`],
          ['diagnostics', 'Crash and performance diagnostics', `<p>The game is built with the Unity engine with Unity Engine Diagnostics enabled. When the app runs or crashes, the engine may send Unity technical information such as crash and error reports, exception logs, and device, operating-system, app-version and performance information. We use the aggregated reports to find and fix problems. Unity processes this information under the ${unityPrivacy}.</p>`],
          ['optional-features', 'Usage analytics, ads and in-app purchases', `<p>Some versions of the app may include the features below. The information listed is handled only in versions that include that feature.</p><ul><li><strong>Usage analytics (Google Firebase Analytics):</strong> when and how often you open the app, play activity (such as number of runs, floor reached and how accurately you kept the beat), device model and operating system, whether sound is playing over Bluetooth, approximate region such as country, and an identifier created for each installation. We use it to understand and improve the app and to measure how well our own advertising works.</li><li><strong>Ads (Google AdMob and its advertising partners):</strong> advertising identifier (depending on your device settings and consent), IP address and the approximate region inferred from it, device information, and ads you viewed or tapped. It is used to show ads, measure their performance and prevent invalid clicks.</li><li><strong>In-app purchases:</strong> the item you bought and proof of purchase, used to deliver and restore what you bought. Apple or Google processes the payment; we never receive payment details such as card numbers.</li></ul><p>How Google uses information: <a href="https://policies.google.com/technologies/partner-sites">https://policies.google.com/technologies/partner-sites</a></p>`],
          ['device', 'Notifications, sharing and device features', '<p>Rank alerts tell you when another player passes your score in Today’s Knock Dash. The game asks for notification permission only if you choose to receive alerts. When alerts are on, we store a push address that identifies the device to notify (a Firebase registration token), your app language and your time zone with your anonymous player ID on Unity Gaming Services. We also store the date and number of alerts sent so that we do not send too many. To deliver an alert, we pass the push address and the alert text (the other player’s ranking name, your rank and the score difference) to Google’s Firebase Cloud Messaging; on iPhone, alerts are delivered through Apple’s push notification service. If you pass another player’s score, your ranking name may appear in that player’s alert. When you turn alerts off in Settings, we delete the stored push address.</p><p>Daily reminders in earlier versions are local notifications created on your device with Unity Mobile Notifications; no data is sent to a server for them.</p><p>When you choose Share on a result, the game creates a result card image and opens your device’s share sheet; on Android 10 and later the image is first saved to Pictures/DdokDdokTwi on your device. The app you share to handles what you send under its own policy. Vibration feedback is produced locally. The game does not use your camera, microphone, contacts, photo library contents or your device’s location services (such as GPS).</p><p>When you open a nearby duel, the app uses Bluetooth to find devices close to you. While the duel window is open, your leaderboard name is visible to nearby devices, and your floor, score and combo are exchanged directly with the paired device over Bluetooth. None of this is sent to a server or stored.</p>'],
          shared('en', 'support-data'),
          shared('en', 'website'),
          ['retention', 'Retention and deletion', `${shared('en', 'retention')[2].split('</p>')[0]}</p><p>Each of the seven weekday rankings resets once a week. The previous week’s scores are archived on Unity Gaming Services and are no longer shown in the game. Your anonymous player ID and ranking name can remain on Unity Gaming Services after you remove the app; email ${mail} with your ranking name and we will delete them together with your current and archived ranking entries. Diagnostics are retained by Unity under its policy. Usage analytics data is kept for up to 14 months. Google and Apple keep advertising and payment data under their own policies.</p><p>We delete your push address when you turn alerts off or when the address is found to be no longer valid. Other information used for alerts can remain with your anonymous player ID, and we delete it on request in the same way as above.</p><p>Local game data can be removed through your device’s app-storage controls, where available, or by removing the app. This does not necessarily remove operating-system backups, which you manage with your backup provider.</p>`],
          ['sharing', 'Recipients and international processing', `<p>Providers include Unity for anonymous sign-in, rankings and engine diagnostics; Google for support email; Apple and Google for app distribution through their stores; and GitHub for hosting this website. Providers also include Google and its advertising partners in versions with usage analytics or ads, and Apple and Google in versions with in-app purchases. In versions with rank alerts, Unity and Google, and Apple on iPhone, also process information to store and deliver alerts. Other players see the ranking information described above. We do not sell your ranking name, ranking records or support messages, or use them for advertising. Information may also be disclosed when legally required or necessary for security or a legal claim.</p><p>Providers may process information in the United States and other countries where they operate. Their policies describe applicable transfers and safeguards: ${unityPrivacy}, ${google}, ${apple}, ${github}.</p>`],
          ['rights', shared('en', 'rights')[1], `${shared('en', 'rights')[2]}<p>In versions with ads, you can opt out of personalized ads. On iPhone, we ask for permission before tracking you across other companies’ apps and websites, and you can change this at any time under Tracking in Settings. On Android, you can delete your advertising ID in the Ads section of your device settings. Where the law requires consent, we ask for it first. You can still play if you opt out, and you may see non-personalized ads.</p><p>You can turn alerts off at any time in the game’s settings or your device settings. You can still play if you do.</p>`],
          ['age', 'Children and young players', `<p>${name} does not ask for a real name, email, age or contact details and does not knowingly collect personal information from children. Because ranking names are visible to other players, players should not use their real name or contact details as a ranking name. Younger players may need permission from a parent or guardian under local law.</p><p>If you believe a child has sent us personal information or used identifying information as a ranking name, contact us so we can review and, where appropriate, delete it.</p>`],
          shared('en', 'security'),
          shared('en', 'changes')
        ]
      }
    },
    ko: {
      home: {
        title: '똑똑튀(Knock Dash) — 음악에 맞춰 문을 두드리는 리듬 게임 | ProjectUnknown',
        description: '헤드폰 끼고 한밤중 복도식 아파트를 벨튀! 음악 박자에 맞춰 문을 두드리고 들키기 전에 튀는 원버튼 리듬 게임 똑똑튀. 날마다 모두가 같은 아파트에 도전해요. 게임 소개와 공식 고객지원.',
        eyebrow: '원버튼 리듬 게임',
        headline: '음악에 맞춰 똑똑,<br>들키기 전에 <em>튀어!</em>',
        intro: '헤드폰 낀 중딩이 한밤중 복도식 아파트를 벨튀해요. 박자에 맞춰 문을 두드려 드럼을 얹고, 문이 열리기 전에 튀세요.',
        discover: '어떤 게임인가요?', help: '고객지원', availability: 'iPhone과 Android 출시를 준비하고 있어요.',
        artAlt: '분홍 트레이닝복에 연두색 헤드폰, 슬리퍼 차림으로 음표 사이에서 두 팔을 번쩍 든 똑똑튀 주인공', sticker: '',
        sectionLabel: '똑똑하고, 튀고, 또 똑똑',
        sectionTitle: '모든 문이<br>드럼이에요.',
        sectionIntro: '철문은 킥, 나무문은 클랩, 쇠고리 달린 문은 하이햇. 박자에 맞춰 두드리면 내가 드럼을 치는 거예요.',
        features: [
          ['01', '버튼 하나, 박자 하나.', '주먹이 문 한가운데 올 때 화면 아무 데나 탭해요. 문을 놓치거나 벽을 치면 경비 아저씨가 한 걸음 다가와요. 너무 일찍 두드리면 그 집 주민에게 바로 잡혀요.'],
          ['02', '옥상까지 올라가요.', '한 판은 한 곡 완주. 층층이 올라 옥상까지 가요. 이미 열려 있는 문과 꾹 눌러야 하는 셔터를 조심하세요.'],
          ['03', '오늘의 똑똑튀.', '날마다 모두가 같은 아파트, 같은 곡에 도전해요. 몇 번이든 다시 할 수 있고 그날 최고 기록이 순위에 올라요.'],
          ['04', '연속 기록을 이어가요.', '날마다 오늘의 똑똑튀를 하면 연속 기록이 쌓여요. 불 켠 창문으로 그린 결과 카드를 친구에게 공유해 보세요.']
        ],
        note: '세로 화면 · 원버튼 조작 · 한국어·영어·일본어·번체 중국어',
        supportTitle: '박자가 어긋났나요?', supportBody: '타이밍, 오늘의 똑똑튀, 순위, 알림과 개인정보에 관한 도움말을 확인하세요.', supportLink: '고객지원 바로 가기',
        playStore: 'Google Play에서 다운로드', appStore: 'App Store에서 다운로드'
      },
      support: {
        ...base.ko.support,
        title: '다시 박자에 맞춰 볼까요?',
        description: '똑똑튀의 타이밍, 오늘의 똑똑튀, 순위, 순위표 이름, 알림, 기록과 개인정보에 관한 고객지원입니다.',
        questions: [
          ['어떻게 하나요?', '주인공의 주먹이 문 한가운데 올 때 화면 아무 데나 탭해 문을 두드려요. 박자에 딱 맞을수록 점수가 높아요. 문을 놓치거나 빈 벽을 치면 경비 아저씨가 한 걸음 다가오고, 세 걸음이면 잡혀요. 조금 일찍 두드리거나 주민이 이미 문을 열고 나와 있는 집을 두드리면 그 주민에게 바로 잡혀요. 셔터는 박자 끝까지 꾹 누르고 있어요.'],
          ['탭이 빠르거나 늦게 느껴져요.', '시작 화면의 톱니 버튼으로 설정을 열고 판정 보정을 조절하세요. 판이 끝난 뒤 결과 화면에서 평균 타이밍만큼 보정할 수도 있어요. 무선 이어폰은 소리가 늦게 나오는 경우가 많으니 오디오 기기를 바꾸면 다시 맞춰 주세요.'],
          ['오늘의 똑똑튀가 뭔가요?', '하루(기기 시간대 기준 0시~24시) 동안 모두가 같은 곡, 같은 문 배치에 도전해요. 몇 번이든 다시 할 수 있고 그날 최고 점수가 기록돼요. 자유 모드에서는 12곡 중 아무 곡이나 골라 연습할 수 있어요.'],
          ['순위가 안 보여요.', '순위는 인터넷에 연결돼 있어야 보여요. 순위 서비스에 연결되지 않으면 순위 칸과 버튼이 숨겨지고 순위 없이 결과가 나와요. 자정을 넘겨 끝난 판은 새 날 순위표에 올라가지 않아요.'],
          ['순위표 이름은 어떻게 바꾸나요?', '처음에는 자동으로 정해진 이름으로 시작해요. 순위표 창에서 이름 바꾸기를 눌러 띄어쓰기 없는 2~8글자(한글·영어·숫자)로 쓰거나 랜덤 이름을 고르세요. 이름은 다른 플레이어에게 보이니 실명이나 연락처는 쓰지 마세요. 오프라인이면 다음에 연결될 때 올라가요.'],
          ['알림은 언제 오나요?', '알림을 켜 두면, 오늘의 똑똑튀에서 누가 내 기록을 넘어 순위가 밀렸을 때 알려 드려요. 하루에 두 번까지만 오고, 밤 11시부터 아침 8시까지는 오지 않아요. 한 번 온 뒤에는 오늘의 똑똑튀를 다시 할 때까지 더 오지 않아요. 게임의 설정 창에서 켜고 끌 수 있고, 켰는데도 안 오면 기기의 알림 설정을 확인해 주세요. 1.2.1까지의 버전에서는 대신 아침과 밤에 기기가 예약한 알림이 와요.'],
          ['기록은 어디에 저장되나요?', '최고 기록, 오늘 도전 기록, 연속 기록과 설정은 기기에 저장돼요. 기기 간 동기화나 클라우드 저장은 없어요. 오늘의 똑똑튀 점수와 순위표 이름만 순위 서비스에 저장돼요. 앱을 삭제하거나 저장공간을 지우면 기기 기록이 초기화돼요.'],
          ['데이터를 삭제하거나 개인정보 관련 요청을 하려면요?', `기기의 앱 저장공간 설정에서 데이터를 지우거나 앱을 삭제해 기기 기록을 지울 수 있어요. 순위 기록과 익명 이용자 ID는 순위 서비스에 남으며 앱을 삭제해도 지워지지 않아요. 삭제를 원하면 순위표 이름과 마지막으로 플레이한 대략적인 날짜를 적어 ${mail}로 보내 주세요.`]
        ]
      },
      privacy: {
        title: '개인정보처리방침', eyebrow: '개인정보 안내',
        description: '똑똑튀(Knock Dash)의 기기 내 기록, 익명 로그인과 오늘의 똑똑튀 순위, 알림, 오류 진단, 고객지원 정보와 이용 분석·광고·인앱 결제가 들어간 버전의 정보 처리 안내입니다.',
        intro: `이 방침은 ${operator}(Project Unknown으로도 표기)가 운영하는 똑똑튀(영문명 Knock Dash)와 지원 페이지에 적용됩니다. 앱 식별자(Android 패키지명·iOS 번들 ID)는 <span class="identifier">${packageName}</span>이며 개인정보 문의처는 ${mail}입니다.`,
        summaryTitle: '먼저 간단히 알려드려요',
        summary: '똑똑튀에는 회원가입이 없습니다. 기록과 설정은 기기에 저장됩니다. 오늘의 똑똑튀 순위를 위해 Unity Gaming Services가 익명 이용자 ID, 순위표 이름과 그날의 점수를 저장합니다. Unity 엔진이 오류·기기 진단 정보를 Unity에 보낼 수 있습니다. 이메일로 보내주신 정보는 문의를 해결하는 데 사용합니다. 이용 분석, 광고, 인앱 결제가 들어간 버전에서는 그 기능에 필요한 정보를 Google과 Apple 등 제공자가 처리합니다. 역전 알림을 켜면 알림을 보내는 데 필요한 정보를 Unity와 Google이 처리합니다.',
        sections: [
          ['local-data', '기기에 저장하는 게임 정보', '<p>게임은 최고 층과 점수, 오늘의 최고 기록과 도전 횟수, 연속 기록, 최근 플레이한 곡, 안내 확인 여부, 순위표 이름, 설정(판정 보정, 언어, 진동, 화면 흔들림, 알림)을 기기에 저장합니다. 게임을 작동시키고 이용자의 선택을 기억하기 위한 정보입니다.</p><p>이 기록 가운데 순위표 이름과 오늘의 똑똑튀 점수는 아래 설명처럼 서버에 저장합니다. 이용 분석이 들어간 버전에서는 아래 <a href="#optional-features">4번</a>에 적은 플레이 기록도 보냅니다. 역전 알림을 켜면 아래 <a href="#device">5번</a>에 적은 정보도 서버에 저장합니다. 그 밖의 기록은 업로드하지 않습니다. 기기나 운영체제의 백업에는 포함될 수 있습니다. 기록은 삭제되거나 덮어쓰기 전까지 기기에 남으며 저장공간을 지우면 영구적으로 사라질 수 있습니다.</p>'],
          ['ranking', '오늘의 똑똑튀 순위', `<p>날마다 순위를 보여 주기 위해 Unity Technologies의 Unity Gaming Services(Authentication, Leaderboards, Cloud Code, Cloud Save)를 사용합니다. 게임이 처음 연결될 때 Unity Authentication이 익명으로 로그인해 무작위 이용자 ID를 만들고, 다음에도 같은 ID를 쓰도록 세션 토큰을 기기에 보관합니다. 이메일, 전화번호, 비밀번호나 플랫폼 계정은 필요하지 않으며 운영자는 이 ID를 실제 신원과 연결하지 않습니다.</p><p>오늘의 똑똑튀 판을 끝내고 저장된 그날 점수를 넘으면 점수와 함께 도달한 층, 날짜, 게임 규칙 버전을 메타데이터로 보냅니다. 순위표 이름(자동으로 정해지거나 이용자가 고른 이름)은 이용자 ID와 함께 저장됩니다. 순위표 이름, 층과 점수는 다른 플레이어에게 보입니다. 같은 이름을 구분하기 위해 순위 서비스가 이름 뒤에 짧은 번호를 붙여 저장하며, 게임 화면에는 표시하지 않습니다. 공정한 순위를 위해 도달한 층에서 가능한 최고 점수를 넘는 기록은 올리지 않습니다.</p><p>역전 알림이 들어간 버전에서는 오늘의 똑똑튀 기록이 오를 때 서버가 등수를 계산하며, 이미 처리한 점수와 등수를 이용자 ID와 함께 저장합니다.</p><p>Unity는 서비스 제공과 보안을 위해 IP 주소, 기기·SDK 정보 등 연결 정보를 처리합니다. ${unityPrivacyKo}과 ${unityPlayerKo}를 참고해 주세요.</p>`],
          ['diagnostics', '오류·성능 진단', `<p>게임은 Unity 엔진으로 만들었으며 Unity 엔진 진단(Engine Diagnostics)이 켜져 있습니다. 앱이 실행되거나 오류로 종료될 때 엔진이 오류·예외 보고와 기기, 운영체제, 앱 버전, 성능 정보 같은 기술 정보를 Unity에 보낼 수 있습니다. 운영자는 집계된 보고서로 문제를 찾아 고칩니다. Unity는 ${unityPrivacyKo}에 따라 이 정보를 처리합니다.</p>`],
          ['optional-features', '이용 분석, 광고와 인앱 결제', `<p>앱의 버전에 따라 아래 기능이 들어갈 수 있으며, 그 기능이 들어간 버전에서만 해당 정보를 처리합니다.</p><ul><li><strong>이용 분석(Google Firebase Analytics):</strong> 앱을 연 날짜와 횟수, 플레이 기록(판 수, 도달한 층, 박자를 얼마나 맞혔는지 등), 기기 종류와 운영체제, 소리가 블루투스로 나가는지 여부, 국가 등 대략적인 지역, 앱 설치마다 만들어지는 식별자. 앱이 어떻게 쓰이는지 알고 개선하며, 우리가 낸 광고의 효과를 재는 데 사용합니다.</li><li><strong>광고(Google AdMob과 그 광고 파트너):</strong> 광고 식별자(기기 설정과 이용자의 동의에 따라), IP 주소와 그로 짐작한 대략적인 지역, 기기 정보, 광고를 보거나 누른 기록. 광고를 보여 주고, 성과를 재고, 부정 클릭을 막는 데 사용합니다.</li><li><strong>인앱 결제:</strong> 산 상품과 구매 확인 정보. 상품을 제공하고 복원하는 데 사용합니다. 결제는 Apple 또는 Google이 처리하며 운영자는 카드 번호 같은 결제 수단 정보를 받지 않습니다.</li></ul><p>Google이 정보를 쓰는 방법은 <a href="https://policies.google.com/technologies/partner-sites">https://policies.google.com/technologies/partner-sites</a> 에서 확인할 수 있습니다.</p>`],
          ['device', '알림, 공유와 기기 기능', '<p>역전 알림은 오늘의 똑똑튀에서 다른 플레이어가 내 점수를 넘었을 때 오는 알림입니다. 게임 안에서 알림을 받겠다고 고른 경우에만 알림 권한을 요청합니다. 알림을 켜면 알림을 받을 기기를 가리키는 푸시 주소(Firebase 등록 토큰), 앱에서 쓰는 언어와 시간대를 익명 이용자 ID와 함께 Unity Gaming Services에 저장하고, 너무 자주 보내지 않기 위해 알림을 보낸 날짜와 횟수도 저장합니다. 알림을 보낼 때는 푸시 주소와 알림 내용(상대의 순위표 이름, 등수, 점수 차이)을 Google의 Firebase Cloud Messaging에 전달하며, iPhone에서는 Apple의 푸시 알림 서비스를 거칩니다. 내가 다른 플레이어의 점수를 넘으면 내 순위표 이름이 그 플레이어의 알림에 표시될 수 있습니다. 설정에서 알림을 끄면 저장된 푸시 주소를 지웁니다.</p><p>이전 버전의 매일 오는 알림은 Unity Mobile Notifications로 기기 안에서 예약하는 로컬 알림이며, 이를 위해 서버로 정보를 보내지 않습니다.</p><p>결과 화면에서 공유를 고르면 결과 카드 이미지를 만들어 기기의 공유 창을 엽니다. Android 10 이상에서는 이미지를 먼저 기기의 Pictures/DdokDdokTwi 폴더에 저장합니다. 공유한 내용은 받는 앱의 정책에 따라 처리됩니다. 진동은 기기에서 직접 만듭니다. 카메라, 마이크, 연락처, 사진 보관함의 내용이나 기기의 위치 기능(GPS 등)은 사용하지 않습니다.</p><p>옆 사람과 대결을 열면 블루투스로 가까이 있는 기기를 찾습니다. 대결 창이 열려 있는 동안 순위표 이름이 주변 기기에 보이고, 짝이 된 기기와 층·점수·콤보를 블루투스로 직접 주고받습니다. 이 정보는 서버로 보내지 않고 저장하지도 않습니다.</p>'],
          shared('ko', 'support-data'),
          shared('ko', 'website'),
          ['retention', '보관 및 삭제', `${shared('ko', 'retention')[2].split('</p>')[0]}</p><p>요일별 순위표 7개는 일주일에 한 번 초기화됩니다. 지난 주 기록은 Unity Gaming Services에 보관(아카이브)되며 게임에서는 더 이상 보이지 않습니다. 익명 이용자 ID와 순위표 이름은 앱을 삭제해도 Unity Gaming Services에 남을 수 있으며, 순위표 이름을 적어 ${mail}로 요청하면 현재와 보관된 순위 기록과 함께 삭제합니다. 진단 정보는 Unity가 자체 정책에 따라 보관합니다. 이용 분석 정보는 최대 14개월 보관합니다. 광고와 결제 정보는 Google과 Apple이 각자의 정책에 따라 보관합니다.</p><p>푸시 주소는 알림을 끄거나 더 이상 쓸 수 없는 주소로 확인되면 지웁니다. 알림에 쓰는 나머지 정보는 익명 이용자 ID와 함께 남을 수 있으며, 위와 같은 방법으로 요청하면 함께 삭제합니다.</p><p>기기 내 게임 정보는 기기에서 제공하는 앱 저장공간 설정이나 앱 제거를 통해 삭제할 수 있습니다. OS 백업까지 함께 삭제된다는 의미는 아니며 백업 제공자의 설정에서 별도로 관리해야 합니다.</p>`],
          ['sharing', '정보를 처리하는 서비스와 국외 처리', `<p>이용하는 제공자는 익명 로그인·순위표·엔진 진단을 위한 Unity, 지원 이메일을 위한 Google, 스토어 배포를 위한 Apple과 Google, 웹 호스팅을 위한 GitHub입니다. 이용 분석이나 광고가 들어간 버전에서는 Google과 그 광고 파트너, 인앱 결제가 들어간 버전에서는 Apple과 Google도 정보를 처리합니다. 역전 알림이 들어간 버전에서는 알림을 저장하고 보내기 위해 Unity와 Google, iPhone에서는 Apple도 정보를 처리합니다. 다른 플레이어는 위에 설명한 순위 정보를 볼 수 있습니다. 순위표 이름, 순위 기록과 문의 내용은 판매하거나 광고에 사용하지 않습니다. 법령상 의무, 보안이나 법적 분쟁 대응에 필요한 경우 정보가 제공될 수 있습니다.</p><p>제공자는 미국 등 사업을 운영하는 국가에서 정보를 처리할 수 있습니다. 이전 및 보호조치에 관한 내용은 ${unityPrivacyKo}, ${googleKo}, ${apple}, ${github}의 안내를 참고해 주세요.</p>`],
          ['rights', shared('ko', 'rights')[1], `${shared('ko', 'rights')[2]}<p>광고가 들어간 버전에서는 맞춤 광고를 거부할 수 있습니다. iPhone은 다른 회사의 앱과 웹사이트에 걸친 추적을 하기 전에 허락을 묻고, 설정의 "추적"에서 언제든 바꿀 수 있습니다. Android는 기기 설정의 광고 항목에서 광고 ID를 지울 수 있습니다. 법에 따라 동의가 필요한 지역에서는 먼저 동의를 받습니다. 거부해도 게임은 그대로 할 수 있으며, 맞춤이 아닌 광고가 나올 수 있습니다.</p><p>알림은 게임의 설정이나 기기의 설정에서 언제든 끌 수 있으며, 꺼도 게임은 그대로 할 수 있습니다.</p>`],
          ['age', '아동과 청소년', `<p>똑똑튀는 실명, 이메일, 나이나 연락처를 묻지 않으며 아동의 개인정보를 의도적으로 수집하지 않습니다. 순위표 이름은 다른 플레이어에게 보이므로 실명이나 연락처를 이름으로 쓰지 않도록 해 주세요. 지역 법률에 따라 청소년 이용자에게 부모 또는 법정대리인의 동의가 필요할 수 있습니다.</p><p>아동이 문의를 통해 개인정보를 보냈거나 순위표 이름에 알아볼 수 있는 정보를 썼다고 생각되면 연락해 주세요. 확인 후 필요한 경우 삭제합니다.</p>`],
          shared('ko', 'security'),
          shared('ko', 'changes')
        ]
      }
    }
  };
}
