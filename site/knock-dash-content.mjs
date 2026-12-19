// Knock Dash (Korean title 똑똑튀) public copy. The privacy sections are the text of
// docs/privacy_policy.md in the game repository; edit both together. They cover features
// that only some versions include, so do not state here that the game lacks ads or purchases.
export function content({ operator, email, packageName, base }) {
  const mail = `<a href="mailto:${email}">${email}</a>`;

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
        sectionIntro: 'Steel doors kick, wooden doors clap, doorbells ring. Hit them on the beat and you are the one playing the drums.',
        features: [
          ['01', 'One button. Every beat.', 'Tap anywhere to knock as your fist lands on the middle of a door. Knock too early, miss a door or bang on a wall, and the security guard gets a step closer.'],
          ['02', 'Climb to the rooftop.', 'One run is one full song, floor by floor up to the rooftop. Watch out for doors that open a beat early and shutters you have to hold down.'],
          ['03', 'Today’s Building.', 'Everyone gets the same building and song each day. Try as often as you like; your best run of the day goes on the ranking.'],
          ['04', 'Keep the streak going.', 'Play Today’s Building on consecutive days to build a streak, and share a result card of the floors you lit up.']
        ],
        note: 'Portrait play · One-button controls · Korean, English, Japanese, Traditional Chinese',
        supportTitle: 'Off the beat?', supportBody: 'Get help with timing, Today’s Building, rankings, notifications or privacy.', supportLink: 'Visit support',
        playStore: 'Get it on Google Play', appStore: 'Download on the App Store'
      },
      support: {
        ...base.en.support,
        title: 'Let’s get you back on the beat.',
        description: 'Help with Knock Dash timing, Today’s Building, rankings, your ranking name, notifications, saved records and privacy.',
        questions: [
          ['How do I play?', 'Tap anywhere on the screen to knock when the hero’s fist reaches the middle of a door. On-beat knocks score the most. Missing a door, banging on an empty wall or knocking far too early brings trouble: three steps by the security guard and the run is over. Some doors are already open — don’t knock on those. Shutters ask you to hold until the end of the beat.'],
          ['My taps feel early or late. What can I do?', 'Open Settings from the gear button on the title screen and adjust Sync offset. After a run, the result screen can also apply your average timing for you. Wireless headphones usually add a delay, so recheck the offset when you switch audio devices.'],
          ['What is Today’s Building?', 'Each day (midnight to midnight in your device’s time zone) everyone gets the same song and door layout. You can try as many times as you like; your best score of the day counts. Free Play keeps random runs for practice.'],
          ['Why can’t I see the ranking?', 'Rankings need an internet connection. If the game cannot reach the ranking service, the ranking area and button are hidden and your result is shown without ranks. A run that ends after midnight is not added to the new day’s ranking.'],
          ['How do I change my ranking name?', 'You start with an automatically generated name. Open the ranking window and choose to change it, then type a name of 2–8 letters or numbers without spaces, or pick a random one. Other players can see this name, so please don’t use your real name or contact details. If you are offline, the name is uploaded the next time you connect.'],
          ['How do new-building notifications work?', 'After your first Today’s Building run, the game asks once whether to remind you. If you agree, your device shows the system permission prompt, then schedules one reminder in the evening. You can turn reminders off in Settings or in your device’s notification settings. Reminders are scheduled on your device; no notification server is used.'],
          ['Where are my records saved?', 'Best records, today’s attempts, your streak and settings are saved on your device. There is no cross-device sync or cloud save. Only your Today’s Building scores and ranking name are stored on the ranking service. Removing the app or clearing its storage resets local records.'],
          ['How can I delete data or make a privacy request?', `Remove local data by clearing the app’s storage, where available, or by removing the app. Ranking entries and your anonymous player ID are kept by the ranking service and are not erased by removing the app; to have them deleted, email ${mail} with your ranking name and roughly when you last played.`]
        ]
      },
      privacy: {
        title: 'Privacy policy', eyebrow: 'Your information',
        description: 'What information Knock Dash handles, why, who processes it, how long it is kept and the choices you have.',
        intro: `This policy applies to Knock Dash (똑똑튀 in Korean), operated by ${operator} (also styled Project Unknown). App identifier (Android package and iOS bundle): <span class="identifier">${packageName}</span>. Privacy contact: ${mail}.`,
        summaryTitle: 'The short version',
        summary: 'There is no sign-up, and we do not collect your name, email or precise location. For the Today’s Building ranking, a server stores an anonymous player ID, your ranking name and your game records. The Unity engine may send device and error information. Versions that include usage analytics, ads or in-app purchases also handle the information listed for those features below.',
        sections: [
          ['collected', 'What we collect', `<p>The app has no sign-up. We do not collect your name, email, phone number, precise location, contacts, or photos.</p><p>For the "Today's Building" leaderboard, the following is stored on a server:</p><ul><li><strong>Anonymous player ID</strong>: a random identifier created automatically the first time you open the app. It is not linked to your real identity.</li><li><strong>Leaderboard name</strong>: a nickname picked for you automatically or chosen by you.</li><li><strong>Game records</strong>: score, floor reached, and date.</li></ul><p>The game engine (Unity) may also send device information (device model, OS version, error logs) so we can fix crashes.</p><p>Some versions of the app may include the features below. The information listed is handled only in versions that include that feature.</p><ul><li><strong>Usage analytics</strong>: when and how often you open the app, play activity (such as number of runs and floor reached), device model and OS, approximate region such as country, and an identifier created for each installation.</li><li><strong>Ads</strong>: advertising identifier (depending on your device settings and consent), IP address and the approximate region inferred from it, device information, and ads you viewed or tapped.</li><li><strong>In-app purchases</strong>: the item you bought and proof of purchase. Apple or Google processes the payment; we never receive payment details such as card numbers.</li></ul>`],
          ['purposes', 'Why we use it', `<ul><li>To show rankings and names on the leaderboard</li><li>To prevent cheating</li><li>To find and fix errors</li><li>(Versions with usage analytics) To understand how the app is used, improve it, and measure how well our own advertising works</li><li>(Versions with ads) To show ads, measure their performance, and prevent invalid clicks</li><li>(Versions with in-app purchases) To deliver and restore what you bought</li></ul><p>We do not use your leaderboard name or leaderboard records for advertising.</p>`],
          ['providers', 'Service providers', `<p>The leaderboard and anonymous sign-in are run by Unity Gaming Services (Authentication, Leaderboards) from Unity Technologies. Servers may be located outside your country. Unity's privacy policy: <a href="https://unity.com/legal/privacy-policy">https://unity.com/legal/privacy-policy</a></p><p>In versions with usage analytics, Google's Firebase Analytics processes the information above. In versions with ads, Google AdMob and its advertising partners do. How Google uses information: <a href="https://policies.google.com/technologies/partner-sites">https://policies.google.com/technologies/partner-sites</a></p>`],
          ['retention', 'Retention', `<p>Each weekday leaderboard resets every week; the previous week's records are kept for one more week and then deleted. Your anonymous player ID and leaderboard name may remain on the server after you delete the app; we delete them on request. Usage analytics data is kept for up to 14 months. Google and Apple keep advertising and payment data under their own policies.</p>`],
          ['local-data', 'Stored only on your device', `<p>Best scores, settings (sync offset, language, notifications), and streaks are stored on your device. Nothing beyond the leaderboard and usage analytics information listed in section 1 is sent to a server. New-building notifications are scheduled on your device; no data is sent for them.</p>`],
          ['choices', 'Your choices', `<p>You can change your leaderboard name at any time from the leaderboard screen. To access or delete data stored on the server, contact us below with your leaderboard name.</p><p>In versions with ads, you can opt out of personalized ads. On iPhone, we ask for permission before tracking you across other companies' apps and websites, and you can change this at any time under Tracking in Settings. On Android, you can delete your advertising ID in the Ads section of your device settings. Where the law requires consent, we ask for it first. You can still play if you opt out, and you may see non-personalized ads.</p>`],
          ['children', 'Children', `<p>The app is not directed primarily at children and does not knowingly collect personal information from children. If we learn that a child's information was collected without a parent's or guardian's consent, we delete it.</p>`],
          ['contact', 'Contact', `<p>Project Unknown · ${mail}</p>`],
          ['changes', 'Changes', `<p>We will post any changes on this page. Effective date: 19 December 2026</p>`]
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
        sectionIntro: '철문은 킥, 나무문은 클랩, 초인종은 벨. 박자에 맞춰 두드리면 내가 드럼을 치는 거예요.',
        features: [
          ['01', '버튼 하나, 박자 하나.', '주먹이 문 한가운데 올 때 화면 아무 데나 탭해요. 너무 일찍 두드리거나 문을 놓치거나 벽을 치면 경비 아저씨가 한 걸음 다가와요.'],
          ['02', '옥상까지 올라가요.', '한 판은 한 곡 완주. 층층이 올라 옥상까지 가요. 한 박 먼저 열리는 문과 꾹 눌러야 하는 셔터를 조심하세요.'],
          ['03', '오늘의 아파트.', '날마다 모두가 같은 아파트, 같은 곡에 도전해요. 몇 번이든 다시 할 수 있고 그날 최고 기록이 순위에 올라요.'],
          ['04', '연속 기록을 이어가요.', '날마다 오늘의 아파트를 하면 연속 기록이 쌓여요. 불 켠 창문으로 그린 결과 카드를 친구에게 공유해 보세요.']
        ],
        note: '세로 화면 · 원버튼 조작 · 한국어·영어·일본어·번체 중국어',
        supportTitle: '박자가 어긋났나요?', supportBody: '타이밍, 오늘의 아파트, 순위, 알림과 개인정보에 관한 도움말을 확인하세요.', supportLink: '고객지원 바로 가기',
        playStore: 'Google Play에서 다운로드', appStore: 'App Store에서 다운로드'
      },
      support: {
        ...base.ko.support,
        title: '다시 박자에 맞춰 볼까요?',
        description: '똑똑튀의 타이밍, 오늘의 아파트, 순위, 순위표 이름, 알림, 기록과 개인정보에 관한 고객지원입니다.',
        questions: [
          ['어떻게 하나요?', '주인공의 주먹이 문 한가운데 올 때 화면 아무 데나 탭해 문을 두드려요. 박자에 딱 맞을수록 점수가 높아요. 문을 놓치거나 빈 벽을 치거나 너무 일찍 두드리면 경비 아저씨가 다가오고, 세 걸음이면 잡혀요. 주민이 이미 문을 열고 나와 있는 집은 두드리지 마세요. 셔터는 박자 끝까지 꾹 누르고 있어요.'],
          ['탭이 빠르거나 늦게 느껴져요.', '시작 화면의 톱니 버튼으로 설정을 열고 싱크 보정을 조절하세요. 판이 끝난 뒤 결과 화면에서 평균 타이밍만큼 보정할 수도 있어요. 무선 이어폰은 소리가 늦게 나오는 경우가 많으니 오디오 기기를 바꾸면 다시 맞춰 주세요.'],
          ['오늘의 아파트가 뭔가요?', '하루(기기 시간대 기준 0시~24시) 동안 모두가 같은 곡, 같은 문 배치에 도전해요. 몇 번이든 다시 할 수 있고 그날 최고 점수가 기록돼요. 자유 모드에서는 매번 다른 판으로 연습할 수 있어요.'],
          ['순위가 안 보여요.', '순위는 인터넷에 연결돼 있어야 보여요. 순위 서비스에 연결되지 않으면 순위 칸과 버튼이 숨겨지고 순위 없이 결과가 나와요. 자정을 넘겨 끝난 판은 새 날 순위표에 올라가지 않아요.'],
          ['순위표 이름은 어떻게 바꾸나요?', '처음에는 자동으로 정해진 이름으로 시작해요. 순위표 창에서 이름 바꾸기를 눌러 띄어쓰기 없는 2~8글자(한글·영어·숫자)로 쓰거나 랜덤 이름을 고르세요. 이름은 다른 플레이어에게 보이니 실명이나 연락처는 쓰지 마세요. 오프라인이면 다음에 연결될 때 올라가요.'],
          ['새 아파트 알림은 어떻게 받나요?', '오늘의 아파트를 처음 끝내면 알림을 받을지 한 번 물어봐요. "알려 주세요"를 고르면 기기 권한 창이 나오고, 저녁에 하루 한 번 알림이 예약돼요. 설정 창이나 기기 알림 설정에서 끌 수 있어요. 알림은 기기 안에서 예약되며 알림 서버를 쓰지 않아요.'],
          ['기록은 어디에 저장되나요?', '최고 기록, 오늘 도전 기록, 연속 기록과 설정은 기기에 저장돼요. 기기 간 동기화나 클라우드 저장은 없어요. 오늘의 아파트 점수와 순위표 이름만 순위 서비스에 저장돼요. 앱을 삭제하거나 저장공간을 지우면 기기 기록이 초기화돼요.'],
          ['데이터를 삭제하거나 개인정보 관련 요청을 하려면요?', `기기의 앱 저장공간 설정에서 데이터를 지우거나 앱을 삭제해 기기 기록을 지울 수 있어요. 순위 기록과 익명 이용자 ID는 순위 서비스에 남으며 앱을 삭제해도 지워지지 않아요. 삭제를 원하면 순위표 이름과 마지막으로 플레이한 대략적인 날짜를 적어 ${mail}로 보내 주세요.`]
        ]
      },
      privacy: {
        title: '개인정보처리방침', eyebrow: '개인정보 안내',
        description: '똑똑튀(Knock Dash)가 처리하는 정보와 이용 목적, 처리를 맡기는 곳, 보관 기간과 이용자의 권리 안내입니다.',
        intro: `이 방침은 ${operator}(Project Unknown으로도 표기)가 운영하는 똑똑튀(영문명 Knock Dash)에 적용됩니다. 앱 식별자(Android 패키지명·iOS 번들 ID)는 <span class="identifier">${packageName}</span>이며 개인정보 문의처는 ${mail}입니다.`,
        summaryTitle: '먼저 간단히 알려드려요',
        summary: '회원가입이 없고 이름, 이메일, 정확한 위치를 수집하지 않습니다. 오늘의 아파트 순위를 위해 익명 이용자 ID, 순위표 이름과 게임 기록을 서버에 저장합니다. Unity 엔진이 기기·오류 정보를 보낼 수 있습니다. 이용 분석, 광고, 인앱 결제가 들어간 버전에서는 아래에 적은 해당 기능의 정보도 처리합니다.',
        sections: [
          ['collected', '수집하는 정보', `<p>앱은 회원가입을 받지 않으며, 이름·이메일·전화번호·정확한 위치·연락처·사진을 수집하지 않습니다.</p><p>"오늘의 아파트" 순위표를 위해 다음 정보를 서버에 저장합니다.</p><ul><li><strong>익명 이용자 ID</strong>: 앱을 처음 실행할 때 자동으로 만들어지는 무작위 식별자. 이용자를 실제 신원과 연결하지 않습니다.</li><li><strong>순위표 이름</strong>: 자동으로 정해지거나 이용자가 직접 바꾼 별명.</li><li><strong>게임 기록</strong>: 점수, 도달한 층, 날짜.</li></ul><p>또한 앱 엔진(Unity)이 오류를 고치기 위한 기기 정보(기기 종류, 운영체제 버전, 오류 기록)를 보낼 수 있습니다.</p><p>앱의 버전에 따라 아래 기능이 들어갈 수 있으며, 그 기능이 들어간 버전에서만 해당 정보를 처리합니다.</p><ul><li><strong>이용 분석</strong>: 앱을 연 날짜와 횟수, 플레이 기록(판 수, 도달한 층 등), 기기 종류와 운영체제, 국가 등 대략적인 지역, 앱 설치마다 만들어지는 식별자.</li><li><strong>광고</strong>: 광고 식별자(기기 설정과 이용자의 동의에 따라), IP 주소와 그로 짐작한 대략적인 지역, 기기 정보, 광고를 보거나 누른 기록.</li><li><strong>인앱 결제</strong>: 산 상품과 구매 확인 정보. 결제는 Apple 또는 Google이 처리하며, 우리는 카드 번호 같은 결제 수단 정보를 받지 않습니다.</li></ul>`],
          ['purposes', '이용 목적', `<ul><li>순위표에 등수와 이름을 보여 주기 위해</li><li>기록 조작을 막기 위해</li><li>앱 오류를 찾아 고치기 위해</li><li>(이용 분석이 들어간 버전) 앱이 어떻게 쓰이는지 알고 개선하며, 우리가 낸 광고의 효과를 재기 위해</li><li>(광고가 들어간 버전) 광고를 보여 주고, 그 성과를 재고, 부정 클릭을 막기 위해</li><li>(인앱 결제가 들어간 버전) 산 상품을 제공하고 복원하기 위해</li></ul><p>순위표 이름과 순위표 기록은 광고에 쓰지 않습니다.</p>`],
          ['providers', '처리를 맡기는 곳', `<p>순위표와 익명 로그인은 Unity Technologies의 Unity Gaming Services(Authentication, Leaderboards)가 처리합니다. 서버는 해외에 있을 수 있습니다. Unity의 개인정보 처리방침: <a href="https://unity.com/legal/privacy-policy">https://unity.com/legal/privacy-policy</a></p><p>이용 분석이 들어간 버전에서는 Google의 Firebase Analytics가, 광고가 들어간 버전에서는 Google AdMob과 그 광고 파트너가 위 정보를 처리합니다. Google이 정보를 쓰는 방법: <a href="https://policies.google.com/technologies/partner-sites">https://policies.google.com/technologies/partner-sites</a></p>`],
          ['retention', '보관 기간', `<p>요일별 순위표는 일주일마다 초기화되고, 지난 주 기록은 한 주 더 보관된 뒤 지워집니다. 익명 이용자 ID와 순위표 이름은 앱을 지워도 서버에 남을 수 있으며, 삭제를 요청하면 지웁니다. 이용 분석 정보는 최대 14개월 보관합니다. 광고와 결제 정보는 Google과 Apple이 각자의 방침에 따라 보관합니다.</p>`],
          ['local-data', '기기에만 저장하는 정보', `<p>최고 기록, 설정(싱크 보정·언어·알림), 연속 기록은 이용자의 기기에 저장됩니다. 순위표와 이용 분석을 위해 1번에 적은 정보 말고는 서버로 보내지 않습니다. 새 아파트 알림은 기기 안에서 예약되는 알림이며, 알림을 위해 정보를 보내지 않습니다.</p>`],
          ['choices', '이용자의 권리', `<p>순위표 이름은 앱의 순위표 창에서 언제든 바꿀 수 있습니다. 서버에 저장된 정보의 열람이나 삭제를 원하면 아래 연락처로 알려 주세요. 순위표 이름을 함께 적어 주시면 빠르게 찾을 수 있습니다.</p><p>광고가 들어간 버전에서는 맞춤 광고를 거부할 수 있습니다. iPhone은 다른 회사의 앱과 웹사이트에 걸친 추적을 하기 전에 허락을 묻고, 설정의 "추적"에서 언제든 바꿀 수 있습니다. Android는 기기 설정의 광고 항목에서 광고 ID를 지울 수 있습니다. 법에 따라 동의가 필요한 지역에서는 먼저 동의를 받습니다. 거부해도 게임은 그대로 할 수 있으며, 맞춤이 아닌 광고가 나올 수 있습니다.</p>`],
          ['children', '아동', `<p>앱은 아동을 주된 대상으로 하지 않으며, 아동에게서 의도적으로 개인정보를 수집하지 않습니다. 보호자의 동의 없이 아동의 정보가 수집된 것을 알게 되면 지웁니다.</p>`],
          ['contact', '연락처', `<p>Project Unknown · ${mail}</p>`],
          ['changes', '변경', `<p>이 방침이 바뀌면 이 페이지에 알립니다. 시행일: 2026년 12월 19일</p>`]
        ]
      }
    }
  };
}
