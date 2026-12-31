export function lostMemory(config, base) {
  const game = config.games['lost-memory'];
  const mail = `<a href="mailto:${config.email}">${config.email}</a>`;
  const platformPolicies = '<p><a href="https://www.apple.com/legal/privacy/">Apple</a> · <a href="https://policies.google.com/privacy">Google</a> · <a href="https://docs.unity.com/en-us/iap/privacy-and-consent/overview">Unity IAP</a></p>';
  const content = {};
  for (const lang of ['en', 'ko']) {
    const t = (en, ko) => lang === 'ko' ? ko : en;
    const title = t(game.name, '로스트 메모리: 별이 잊은 이름');
    const intro = t('A boy has lost his name. A girl counts the stars. Lead their companions through a turn-based strategy RPG about the memories that connect them.', '이름을 잃은 소년과 별을 세는 소녀. 두 사람과 동료들이 잊힌 이름을 찾아가는 턴제 전략 RPG입니다.');
    const policySummary = t('How Lost Memory handles local saves, store purchases and support requests.', '로스트 메모리의 기기 내 저장, 스토어 구매 및 문의 정보 처리 안내입니다.');
    const help = t('Player support', '고객 지원');
    const faq = (en, ko, answer, answerKo) => [t(en, ko), t(answer, answerKo)];
    content[lang] = {
      home: {
        title, description: intro, intro,
        eyebrow: t('Turn-based strategy RPG', '턴제 전략 RPG'),
        headline: t('Lost Memory:<br><em>Forgotten Stars</em>', '로스트 메모리<br><em>별이 잊은 이름</em>'),
        discover: t('Explore the game', '게임 살펴보기'), help,
        availability: t('iOS and Android releases are in preparation.', 'iOS와 Android 출시를 준비 중입니다.'),
        artAlt: t('Theo and Seren from Lost Memory', '로스트 메모리의 테오와 세렌'),
        sectionLabel: t('Combat and story', '전투와 이야기'),
        sectionTitle: t('Choose who acts next', '다음에 움직일 동료를 고르세요'),
        sectionIntro: t('Read the terrain and enemy ranges. Pair up two allies to use a duo skill.', '고저차와 적의 공격 범위를 읽고, 두 동료의 행동을 모아 합체기를 쓰세요.'),
        features: [
          ['01', t('Find hidden treasure', '숨은 보물 찾기'), t('Investigate the battlefield and use skills on marked weak spots to uncover treasures.', '전장을 조사하고 표시된 약한 지형에 기술을 써 보물을 찾으세요.')],
          ['02', t('Equip your companions', '동료의 장비 맞추기'), t('Discover rare gear effects, set bonuses and new skills.', '장비의 희귀 효과와 세트 효과를 조합하고 새 기술을 배우세요.')],
          ['03', t('Try the opening for free', '초반을 무료로 체험'), t('Play the prologue through stage 1-4. A one-time purchase unlocks the remaining story.', '서장부터 1-4까지 무료로 플레이하세요. 인앱 구매 한 번으로 남은 이야기를 해금할 수 있습니다.')]
        ],
        note: t('Single player · Nine languages · Save during battle', '1인 플레이 · 9개 언어 · 전투 중 저장'),
        supportTitle: help, supportBody: policySummary, supportLink: help,
        playStore: 'Google Play', appStore: 'App Store'
      },
      support: {
        ...base[lang].support, title, description: policySummary,
        intro: t('Help with battle saves, language settings and the full story purchase.', '전투 저장, 언어 설정, 전체 이야기 구매에 관한 도움말입니다.'),
        contactBody: t('Include your device model, operating system, game version and the stage where the issue occurred.', '기기 모델, 운영체제, 게임 버전과 문제가 발생한 스테이지를 알려 주세요.'),
        questions: [
          faq('Can I save during battle?', '전투 중에 저장할 수 있나요?', 'Open the pause menu and select Save Game. Load the same slot to resume. Progress is stored on your device.', '일시 정지 메뉴에서 게임 저장을 누르세요. 같은 슬롯을 불러오면 이어서 진행할 수 있습니다. 기록은 기기에 저장됩니다.'),
          faq('How do I restore a purchase?', '구매를 어떻게 복원하나요?', 'Use the purchase restore option with the same Apple or Google account. Purchase restore does not restore a deleted save.', '구매할 때 사용한 Apple 또는 Google 계정으로 로그인한 뒤 구매 복원을 누르세요. 삭제한 저장 기록은 복구되지 않습니다.'),
          faq('How do I change the language?', '언어는 어떻게 바꾸나요?', 'Open Settings → Language. System follows your device and falls back to English for unsupported languages.', '설정 → 언어를 여세요. 기기 언어를 선택하면 단말 설정을 따르며 미지원 언어에서는 영어로 표시합니다.')
        ]
      },
      privacy: {
        title: t('Privacy policy', '개인정보처리방침'), eyebrow: title,
        description: policySummary, intro: `${title} · ${config.operator} · ${game.packageName}`,
        summaryTitle: t('Overview', '요약'), summary: policySummary,
        sections: [
          ['local-data', t('Local game data', '기기 내 게임 데이터'), t('<p>The game stores progress, settings and a cached purchase status on your device. There is no Lost Memory account or developer-operated cloud save. Clearing app data or uninstalling can erase local records. Operating-system backups are managed separately.</p>', '<p>진행 기록, 설정, 마지막으로 확인한 구매 상태를 기기에 저장합니다. 별도 게임 계정이나 개발사가 운영하는 클라우드 저장은 없습니다. 앱 데이터 삭제 또는 앱 제거로 기록이 사라질 수 있습니다. 운영체제 백업은 별도로 관리됩니다.</p>')],
          ['purchases', t('Purchases and restoration', '구매 및 복원'), t('<p>Apple or Google processes the payment. The game uses Unity IAP to retrieve localized prices, receive purchase and transaction information, and check whether the current store account owns the story unlock. We do not receive card or bank details. The providers handle transaction information under their own policies.</p>', '<p>결제는 Apple 또는 Google이 처리합니다. 게임은 Unity IAP를 통해 현지 가격과 구매·거래 정보를 받고 현재 스토어 계정에 전체 이야기 구매 권한이 있는지 확인합니다. 개발사는 카드나 은행 계좌 정보를 받지 않습니다. 각 제공자는 자체 정책에 따라 거래 정보를 처리합니다.</p>') + platformPolicies],
          ['purchase-sdk', t('Purchase SDK information', '구매 SDK 정보'), t('<p>On iOS, the Unity purchasing framework declares purchase history, user and device identifiers, diagnostic information, in-app interactions and other usage data. These data types support purchasing features or analytics as declared by the SDK. The shipped privacy manifest does not declare use of these data types for tracking.</p>','<p>iOS용 Unity 구매 프레임워크는 구매 내역, 사용자 및 기기 식별자, 진단 정보, 앱 내 상호작용 및 기타 사용 정보를 신고합니다. SDK는 이를 구매 기능이나 분석에 사용한다고 명시합니다. 배포 빌드의 개인정보 매니페스트는 이러한 데이터를 추적에 사용한다고 신고하지 않습니다.</p>')],
          ['android-data', t('Android purchases and downloads', 'Android 구매 및 다운로드'), t(
            '<p>Unity IAP may process user and device identifiers, purchase history, diagnostics and other app performance data to provide purchasing features and analyze how they work. It may use crash logs for analysis and briefly infer your country from your IP address. The game does not request GPS access.</p><p>Google Play Asset Delivery uses device information and the app version to install and update game files. These services encrypt data in transit. See <a href="https://docs.unity.com/en-us/iap/privacy-and-consent/google-play-data-safety">Unity IAP data safety</a> and <a href="https://developer.android.com/guide/playcore/asset-delivery">Google Play Asset Delivery</a>.</p>',
            '<p>Unity IAP는 구매 기능 제공과 분석을 위해 사용자 및 기기 식별자, 구매 내역, 진단 정보와 기타 앱 성능 데이터를 처리할 수 있습니다. 분석에 비정상 종료 로그를 사용하고, IP 주소에서 접속 국가를 일시적으로 추정할 수 있습니다. 게임은 GPS 접근 권한을 요청하지 않습니다.</p><p>Google Play Asset Delivery는 게임 파일의 설치와 업데이트에 기기 정보와 앱 버전을 사용합니다. 두 서비스 모두 전송 중인 데이터를 암호화합니다. 자세한 내용은 <a href="https://docs.unity.com/en-us/iap/privacy-and-consent/google-play-data-safety">Unity IAP 데이터 보안 안내</a>와 <a href="https://developer.android.com/guide/playcore/asset-delivery">Google Play Asset Delivery 안내</a>에서 확인할 수 있습니다.</p>'
          )],
          ['support', t('Support and privacy requests', '문의 및 개인정보 요청'), t(`<p>When you email us, we use your email address, message and any device details you choose to provide to respond. Please do not send passwords or payment details. Contact ${mail} to ask about, correct or request deletion of support information or data Unity IAP processes on our behalf. For store-account or billing records, contact the store that processed the purchase.</p>`, `<p>이메일로 문의하시면 회신을 위해 이메일 주소, 문의 내용과 직접 알려주신 기기 정보를 이용합니다. 비밀번호나 결제 정보는 보내지 마세요. 문의 정보나 Unity IAP가 개발사를 대신해 처리하는 데이터의 열람, 정정 또는 삭제는 ${mail}로 요청할 수 있습니다. 스토어 계정이나 결제 기록은 해당 스토어에 문의해 주세요.</p>`)],
          base[lang].privacy.sections.find(([id]) => id === 'website'),
          base[lang].privacy.sections.find(([id]) => id === 'changes')
        ]
      }
    };
  }
  return content;
}
